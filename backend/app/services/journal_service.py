from datetime import date

from fastapi import Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.database import get_db

from app.models.journal_entry import JournalEntry
from app.repositories.journal_entry_repository import JournalEntryRepository
from app.repositories.work_type_repository import WorkTypeRepository
from app.schemas.journal import (
    JournalEntryCreate,
    JournalEntryResponse,
    JournalEntryUpdate,
    WorkTypeResponse,
)


class WorkTypeService:
    def __init__(self, repository: WorkTypeRepository):
        self._repository = repository

    def get_all(self) -> list[WorkTypeResponse]:
        work_types = self._repository.get_all()
        return [WorkTypeResponse.model_validate(wt) for wt in work_types]


class JournalEntryService:
    def __init__(
        self,
        entry_repository: JournalEntryRepository,
        work_type_repository: WorkTypeRepository,
    ):
        self._entry_repository = entry_repository
        self._work_type_repository = work_type_repository

    def _to_response(self, entry: JournalEntry) -> JournalEntryResponse:
        return JournalEntryResponse(
            id=entry.id,
            execution_date=entry.execution_date,
            work_type_id=entry.work_type_id,
            volume=entry.volume,
            performer_name=entry.performer_name,
            work_type_name=entry.work_type.name,
            work_type_unit=entry.work_type.unit,
        )

    def _validate_work_type(self, work_type_id: int) -> None:
        work_type = self._work_type_repository.get_by_id(work_type_id)
        if not work_type:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Вид работ не найден",
            )

    def get_all(
        self,
        date_from: date | None = None,
        date_to: date | None = None,
        sort_order: str = "desc",
    ) -> list[JournalEntryResponse]:
        entries = self._entry_repository.get_all(date_from, date_to, sort_order)
        return [self._to_response(entry) for entry in entries]

    def get_by_id(self, entry_id: int) -> JournalEntryResponse:
        entry = self._entry_repository.get_by_id(entry_id)
        if not entry:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Запись не найдена",
            )
        return self._to_response(entry)

    def create(self, data: JournalEntryCreate) -> JournalEntryResponse:
        self._validate_work_type(data.work_type_id)
        entry = JournalEntry(
            execution_date=data.execution_date,
            work_type_id=data.work_type_id,
            volume=data.volume,
            performer_name=data.performer_name.strip(),
        )
        created = self._entry_repository.create(entry)
        return self._to_response(created)

    def update(self, entry_id: int, data: JournalEntryUpdate) -> JournalEntryResponse:
        entry = self._entry_repository.get_by_id(entry_id)
        if not entry:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Запись не найдена",
            )
        self._validate_work_type(data.work_type_id)

        entry.execution_date = data.execution_date
        entry.work_type_id = data.work_type_id
        entry.volume = data.volume
        entry.performer_name = data.performer_name.strip()

        updated = self._entry_repository.update(entry)
        return self._to_response(updated)

    def delete(self, entry_id: int) -> None:
        entry = self._entry_repository.get_by_id(entry_id)
        if not entry:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Запись не найдена",
            )
        self._entry_repository.delete(entry)


def get_work_type_service(db: Session = Depends(get_db)) -> WorkTypeService:
    return WorkTypeService(WorkTypeRepository(db))


def get_journal_entry_service(db: Session = Depends(get_db)) -> JournalEntryService:
    return JournalEntryService(
        JournalEntryRepository(db),
        WorkTypeRepository(db),
    )
