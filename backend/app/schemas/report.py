from datetime import datetime
from pydantic import BaseModel, Field


class ReportCreate(BaseModel):
    reason: str = Field(min_length=5, max_length=500)


class ReportOut(BaseModel):
    id: int
    reporter_user_id: int
    provider_id: int
    reason: str
    status: str
    created_at: datetime

    class Config:
        from_attributes = True
