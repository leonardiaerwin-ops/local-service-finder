from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.core.deps import require_role
from app.db.database import get_db
from app.models.provider import Provider
from app.models.review import Review
from app.models.user import User
from app.schemas.review import ReviewCreate
from app.services.provider_service import refresh_provider_rating

router = APIRouter(prefix="/api/providers/{provider_id}/reviews", tags=["reviews"])


@router.post("")
def create_review(
    provider_id: int,
    payload: ReviewCreate,
    current_user: User = Depends(require_role("customer", "provider")),
    db: Session = Depends(get_db),
):
    provider = db.query(Provider).filter(Provider.id == provider_id, Provider.is_verified.is_(True)).first()
    if not provider:
        raise HTTPException(status_code=404, detail="Provider not found")

    existing = db.query(Review).filter(Review.provider_id == provider_id, Review.user_id == current_user.id).first()
    if existing:
        raise HTTPException(status_code=400, detail="You already reviewed this provider")

    review = Review(provider_id=provider_id, user_id=current_user.id, **payload.model_dump())
    db.add(review)
    db.commit()
    refresh_provider_rating(db, provider_id)
    db.refresh(review)
    return {"message": "Review added successfully", "review_id": review.id}
