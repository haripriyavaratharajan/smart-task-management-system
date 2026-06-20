import json
import logging
from functools import lru_cache

from django.conf import settings
from kafka import KafkaProducer

logger = logging.getLogger(__name__)


@lru_cache(maxsize=1)
def get_producer():
    return KafkaProducer(
        bootstrap_servers=settings.REDPANDA_BOOTSTRAP_SERVERS,
        value_serializer=lambda value: json.dumps(value).encode("utf-8"),
        retries=3,
        linger_ms=10,
    )


def publish_task_event(event_name, task, user):
    payload = {
        "event": event_name,
        "task_id": task.id,
        "user_id": user.id,
        "title": task.title,
        "status": task.status,
        "priority": task.priority,
    }

    try:
        producer = get_producer()
        producer.send(settings.TASK_EVENTS_TOPIC, payload)
        producer.flush(timeout=5)
        logger.info("QUEUE HIT - %s", event_name)
    except Exception as exc:
        logger.exception("QUEUE ERROR - %s: %s", event_name, exc)
