from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session

from app.config import settings
from app.database import Base, SessionLocal, engine
from app.models.work_type import WorkType
from app.routers import journal

DEFAULT_WORK_TYPES = [
    ("Кладка перегородок", "м³"),
    ("Монтаж опалубки", "м²"),
    ("Армирование", "т"),
    ("Бетонирование", "м³"),
    ("Гидроизоляция", "м²"),
    ("Штукатурные работы", "м²"),
    ("Малярные работы", "м²"),
    ("Монтаж кровли", "м²"),
]


def seed_work_types(db: Session) -> None:
    if db.query(WorkType).count() > 0:
        return
    for name, unit in DEFAULT_WORK_TYPES:
        db.add(WorkType(name=name, unit=unit))
    db.commit()


def create_app() -> FastAPI:
    Base.metadata.create_all(bind=engine)

    app = FastAPI(title="Журнал работ на строительном объекте")

    app.add_middleware(
        CORSMiddleware,
        allow_origins=settings.cors_origins,
        allow_credentials=True,
        allow_methods=["*"],
        allow_headers=["*"],
    )

    app.include_router(journal.router)

    @app.on_event("startup")
    def on_startup():
        db = SessionLocal()
        try:
            seed_work_types(db)
        finally:
            db.close()

    return app


app = create_app()
