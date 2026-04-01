from sqlalchemy import func
from sqlalchemy.orm import Session
from app.models.review import Review
from app.models.provider import Provider


def refresh_provider_rating(db: Session, provider_id: int) -> None:
    average = db.query(func.avg(Review.rating)).filter(Review.provider_id == provider_id).scalar() or 0.0
    provider = db.query(Provider).filter(Provider.id == provider_id).first()
    if provider:
        provider.average_rating = round(float(average), 2)
        db.commit()
