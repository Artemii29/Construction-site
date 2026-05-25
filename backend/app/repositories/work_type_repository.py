from sqlalchemy.orm import Session

from app.models.work_type import WorkType
from app.repositories.base import BaseRepository


class WorkTypeRepository(BaseRepository[WorkType]):
    def __init__(self, db: Session):
        super().__init__(db)

    def get_all(self) -> list[WorkType]:
        return self._db.query(WorkType).order_by(WorkType.name).all()

    def get_by_id(self, entity_id: int) -> WorkType | None:
        return self._db.query(WorkType).filter(WorkType.id == entity_id).first()
