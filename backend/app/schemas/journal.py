from datetime import date

from pydantic import BaseModel, ConfigDict, Field


class WorkTypeResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    name: str
    unit: str


class JournalEntryBase(BaseModel):
    execution_date: date
    work_type_id: int = Field(gt=0)
    volume: float = Field(gt=0)
    performer_name: str = Field(min_length=1, max_length=200)


class JournalEntryCreate(JournalEntryBase):
    pass


class JournalEntryUpdate(JournalEntryBase):
    pass


class JournalEntryResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    execution_date: date
    work_type_id: int
    volume: float
    performer_name: str
    work_type_name: str
    work_type_unit: str
