# Smart Task Management System

Production-style full stack internship demo with React, Tailwind CSS, Django REST Framework, PostgreSQL, DragonflyDB, Redpanda, JWT auth, and Swagger/OpenAPI docs.

## Run

```bash
docker compose up --build
```

Open:

- Frontend: http://localhost:3000
- Backend API: http://localhost:8000/api
- Swagger docs: http://localhost:8000/api/docs

## Demo Steps

1. Register a user at http://localhost:3000/register
2. Login at http://localhost:3000/login
3. Create a task.
4. Open the task list.
5. Watch backend logs:

```bash
docker compose logs -f backend
```

Cache logs:

- First task list request: `CACHE MISS`, then `DATABASE HIT`
- Later task list requests: `CACHE HIT`

Queue logs:

- Create task: `QUEUE HIT - Task Created`
- Update task: `QUEUE HIT - Task Updated`
- Delete task: `QUEUE HIT - Task Deleted`

## API Endpoints

| Method | Endpoint | Purpose |
| --- | --- | --- |
| POST | `/api/auth/register/` | Register |
| POST | `/api/auth/login/` | Login and receive JWT tokens |
| POST | `/api/auth/refresh/` | Refresh JWT access token |
| GET | `/api/tasks/` | Get tasks |
| POST | `/api/tasks/` | Create task |
| GET | `/api/tasks/{id}/` | Get one task |
| PUT | `/api/tasks/{id}/` | Update task |
| PATCH | `/api/tasks/{id}/` | Partially update task |
| DELETE | `/api/tasks/{id}/` | Delete task |

## Folder Structure

```text
smart-task-management-system/
  docker-compose.yml
  README.md
  backend/
    Dockerfile
    entrypoint.sh
    manage.py
    requirements.txt
    .env.example
    config/
    tasks/
  frontend/
    Dockerfile
    nginx.conf
    package.json
    src/
```

## Environment Variables

Backend variables are in `backend/.env.example`. Docker Compose loads that file automatically.
Frontend variables are in `frontend/.env.example`; Docker Compose passes `VITE_API_BASE_URL` during the frontend image build.
