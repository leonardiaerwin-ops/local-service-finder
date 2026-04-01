from sqlalchemy import Boolean, Column, DateTime, Float, ForeignKey, Integer, String, Text, func
from sqlalchemy.orm import relationship
from app.db.database import Base


class Provider(Base):
    __tablename__ = "providers"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), unique=True, nullable=False)
    business_name_or_provider_name = Column(String(150), nullable=False)
    category_id = Column(Integer, ForeignKey("categories.id"), nullable=False)
    description = Column(Text, nullable=False)
    skills = Column(Text, nullable=True)
    barangay = Column(String(100), nullable=False, index=True)
    address = Column(String(255), nullable=True)
    phone = Column(String(30), unique=True, nullable=False)
    availability_status = Column(String(20), nullable=False, default="available")
    area_coverage = Column(String(255), nullable=True)
    is_verified = Column(Boolean, nullable=False, default=False)
    is_featured = Column(Boolean, nullable=False, default=False)
    profile_photo = Column(String(255), nullable=True)
    average_rating = Column(Float, nullable=False, default=0.0)
    created_at = Column(DateTime(timezone=True), server_default=func.now())

    user = relationship("User", back_populates="provider")
    category = relationship("Category", back_populates="providers")
    reviews = relationship("Review", back_populates="provider", cascade="all, delete")
    favorites = relationship("Favorite", back_populates="provider", cascade="all, delete")
    reports = relationship("Report", back_populates="provider", cascade="all, delete")
