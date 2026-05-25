from datetime import date
from typing import Literal

from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session

from app.database import get_db
from app.schemas.journal import (
    JournalEntryCreate,
    JournalEntryResponse,
    JournalEntryUpdate,
    WorkTypeResponse,
)
from app.services.journal_service import (
    JournalEntryService,
    WorkTypeService,
    get_journal_entry_service,
    get_work_type_service,
)

router = APIRouter(prefix="/api", tags=["journal"])


@router.get("/work-types", response_model=list[WorkTypeResponse])
def list_work_types(
    service: WorkTypeService = Depends(get_work_type_service),
):
    return service.get_all()


@router.get("/journal-entries", response_model=list[JournalEntryResponse])
def list_journal_entries(
    date_from: date | None = Query(None, description="Фильтр: дата от"),
    date_to: date | None = Query(None, description="Фильтр: дата до"),
    sort_order: Literal["asc", "desc"] = Query("desc", description="Сортировка по дате"),
    service: JournalEntryService = Depends(get_journal_entry_service),
):
    return service.get_all(date_from, date_to, sort_order)


@router.get("/journal-entries/{entry_id}", response_model=JournalEntryResponse)
def get_journal_entry(
    entry_id: int,
    service: JournalEntryService = Depends(get_journal_entry_service),
):
    return service.get_by_id(entry_id)


@router.post("/journal-entries", response_model=JournalEntryResponse, status_code=201)
def create_journal_entry(
    data: JournalEntryCreate,
    service: JournalEntryService = Depends(get_journal_entry_service),
):
    return service.create(data)


@router.put("/journal-entries/{entry_id}", response_model=JournalEntryResponse)
def update_journal_entry(
    entry_id: int,
    data: JournalEntryUpdate,
    service: JournalEntryService = Depends(get_journal_entry_service),
):
    return service.update(entry_id, data)


@router.delete("/journal-entries/{entry_id}", status_code=204)
def delete_journal_entry(
    entry_id: int,
    service: JournalEntryService = Depends(get_journal_entry_service),
):
    service.delete(entry_id)
