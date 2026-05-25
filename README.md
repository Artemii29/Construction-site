# Журнал работ

Учёт работ на строительном объекте: дата, вид работ, объём, исполнитель.

React + TS / FastAPI + SQLite. Tailwind для стилей.

## Запуск

Бэкенд:
```bash
cd backend
py -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

Фронт (отдельный терминал):
```bash
cd frontend
npm install
npm run dev
```

→ http://localhost:5173  
Swagger → http://localhost:8000/docs

БД создаётся сама при первом запуске бэка (`backend/journal.db`).

## По проекту

Справочник видов работ в БД, при старте подтягивается seed-данными.  
Фильтр по датам, сортировка, CRUD через API.

На бэке: routers → services → repositories.  
На фронте: компоненты + хуки.
