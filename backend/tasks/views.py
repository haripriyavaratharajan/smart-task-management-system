import logging

from django.core.cache import cache
from drf_spectacular.utils import extend_schema
from rest_framework import generics, permissions, status
from rest_framework.response import Response

from .events import publish_task_event
from .models import Task
from .serializers import RegisterSerializer, TaskSerializer

logger = logging.getLogger(__name__)


def task_cache_key(user_id):
    return f"user:{user_id}:tasks"


class RegisterView(generics.CreateAPIView):
    serializer_class = RegisterSerializer
    permission_classes = [permissions.AllowAny]


class TaskListCreateView(generics.ListCreateAPIView):
    serializer_class = TaskSerializer

    def get_queryset(self):
        return Task.objects.filter(owner=self.request.user)

    @extend_schema(description="Return authenticated user's tasks. Uses DragonflyDB cache.")
    def list(self, request, *args, **kwargs):
        key = task_cache_key(request.user.id)
        cached_tasks = cache.get(key)

        if cached_tasks is not None:
            logger.info("CACHE HIT")
            return Response(cached_tasks)

        logger.info("CACHE MISS")
        logger.info("DATABASE HIT")
        serializer = self.get_serializer(self.get_queryset(), many=True)
        cache.set(key, serializer.data, timeout=300)
        return Response(serializer.data)

    def perform_create(self, serializer):
        task = serializer.save(owner=self.request.user)
        cache.delete(task_cache_key(self.request.user.id))
        logger.info("DATABASE HIT")
        publish_task_event("Task Created", task, self.request.user)


class TaskDetailView(generics.RetrieveUpdateDestroyAPIView):
    serializer_class = TaskSerializer

    def get_queryset(self):
        return Task.objects.filter(owner=self.request.user)

    def retrieve(self, request, *args, **kwargs):
        logger.info("DATABASE HIT")
        return super().retrieve(request, *args, **kwargs)

    def perform_update(self, serializer):
        task = serializer.save()
        cache.delete(task_cache_key(self.request.user.id))
        logger.info("DATABASE HIT")
        publish_task_event("Task Updated", task, self.request.user)

    def destroy(self, request, *args, **kwargs):
        task = self.get_object()
        task_snapshot = task
        self.perform_destroy(task)
        cache.delete(task_cache_key(request.user.id))
        logger.info("DATABASE HIT")
        publish_task_event("Task Deleted", task_snapshot, request.user)
        return Response(status=status.HTTP_204_NO_CONTENT)
