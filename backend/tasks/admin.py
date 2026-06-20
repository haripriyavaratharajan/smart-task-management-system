from django.contrib import admin

from .models import Task


@admin.register(Task)
class TaskAdmin(admin.ModelAdmin):
    list_display = ("id", "title", "owner", "status", "priority", "due_date", "updated_at")
    list_filter = ("status", "priority", "created_at")
    search_fields = ("title", "description", "owner__username")
