from datetime import datetime
from pydantic import BaseModel, Field


class ProviderCreate(BaseModel):
    business_name_or_provider_name: str = Field(min_length=2, max_length=150)
    category_id: int
    description: str = Field(min_length=10, max_length=1000)
    skills: str | None = None
    barangay: str = Field(min_length=2, max_length=100)
    address: str | None = None
    phone: str = Field(min_length=7, max_length=30)
    availability_status: str = Field(pattern="^(available|busy|unavailable)$")
    area_coverage: str | None = None
    profile_photo: str | None = None


class ProviderUpdate(BaseModel):
    business_name_or_provider_name: str | None = None
    category_id: int | None = None
    description: str | None = None
    skills: str | None = None
    barangay: str | None = None
    address: str | None = None
    phone: str | None = None
    availability_status: str | None = None
    area_coverage: str | None = None
    profile_photo: str | None = None
    is_featured: bool | None = None


class ProviderOut(BaseModel):
    id: int
    user_id: int
    business_name_or_provider_name: str
    category_id: int
    category_name: str
    description: str
    skills: str | None
    barangay: str
    address: str | None
    phone: str
    availability_status: str
    area_coverage: str | None
    is_verified: bool
    is_featured: bool
    profile_photo: str | None
    average_rating: float
    created_at: datetime

    class Config:
        from_attributes = True
