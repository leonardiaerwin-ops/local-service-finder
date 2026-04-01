from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy import or_
from sqlalchemy.orm import Session

from app.core.deps import get_current_user, require_role
from app.db.database import get_db
from app.models.category import Category
from app.models.favorite import Favorite
from app.models.provider import Provider
from app.models.review import Review
from app.models.user import User
from app.schemas.provider import ProviderCreate, ProviderOut, ProviderUpdate

router = APIRouter(prefix="/api/providers", tags=["providers"])


def to_provider_out(provider: Provider) -> dict:
    return {
        "id": provider.id,
        "user_id": provider.user_id,
        "business_name_or_provider_name": provider.business_name_or_provider_name,
        "category_id": provider.category_id,
        "category_name": provider.category.name if provider.category else "",
        "description": provider.description,
        "skills": provider.skills,
        "barangay": provider.barangay,
        "address": provider.address,
        "phone": provider.phone,
        "availability_status": provider.availability_status,
        "area_coverage": provider.area_coverage,
        "is_verified": provider.is_verified,
        "is_featured": provider.is_featured,
        "profile_photo": provider.profile_photo,
        "average_rating": provider.average_rating,
        "created_at": provider.created_at,
    }


@router.get("", response_model=list[ProviderOut])
def list_providers(
    search: str | None = None,
    category_id: int | None = None,
    barangay: str | None = None,
    featured_only: bool = False,
    verified_only: bool = True,
    db: Session = Depends(get_db),
):
    query = db.query(Provider).join(Category)

    if verified_only:
        query = query.filter(Provider.is_verified.is_(True))
    if category_id:
        query = query.filter(Provider.category_id == category_id)
    if barangay:
        query = query.filter(Provider.barangay.ilike(f"%{barangay}%"))
    if featured_only:
        query = query.filter(Provider.is_featured.is_(True))
    if search:
        query = query.filter(
            or_(
                Provider.business_name_or_provider_name.ilike(f"%{search}%"),
                Provider.description.ilike(f"%{search}%"),
                Provider.skills.ilike(f"%{search}%"),
                Category.name.ilike(f"%{search}%"),
            )
        )

    providers = query.order_by(Provider.is_featured.desc(), Provider.average_rating.desc()).all()
    return [to_provider_out(provider) for provider in providers]


@router.get("/me", response_model=ProviderOut)
def get_my_provider_profile(current_user: User = Depends(require_role("provider")), db: Session = Depends(get_db)):
    provider = db.query(Provider).filter(Provider.user_id == current_user.id).first()
    if not provider:
        raise HTTPException(status_code=404, detail="Provider profile not found")
    return to_provider_out(provider)


@router.post("", response_model=ProviderOut)
def create_provider_profile(
    payload: ProviderCreate,
    current_user: User = Depends(require_role("provider")),
    db: Session = Depends(get_db),
):
    existing_profile = db.query(Provider).filter(Provider.user_id == current_user.id).first()
    if existing_profile:
        raise HTTPException(status_code=400, detail="Provider profile already exists")

    duplicate_phone = db.query(Provider).filter(Provider.phone == payload.phone).first()
    if duplicate_phone:
        raise HTTPException(status_code=400, detail="Provider phone already exists")

    category = db.query(Category).filter(Category.id == payload.category_id).first()
    if not category:
        raise HTTPException(status_code=404, detail="Category not found")

    provider = Provider(user_id=current_user.id, **payload.model_dump())
    db.add(provider)
    db.commit()
    db.refresh(provider)
    return to_provider_out(provider)


@router.put("/me", response_model=ProviderOut)
def update_provider_profile(
    payload: ProviderUpdate,
    current_user: User = Depends(require_role("provider")),
    db: Session = Depends(get_db),
):
    provider = db.query(Provider).filter(Provider.user_id == current_user.id).first()
    if not provider:
        raise HTTPException(status_code=404, detail="Provider profile not found")

    data = payload.model_dump(exclude_unset=True)
    if "phone" in data:
        duplicate_phone = db.query(Provider).filter(Provider.phone == data["phone"], Provider.id != provider.id).first()
        if duplicate_phone:
            raise HTTPException(status_code=400, detail="Provider phone already exists")

    for key, value in data.items():
        setattr(provider, key, value)

    db.commit()
    db.refresh(provider)
    return to_provider_out(provider)


@router.get("/{provider_id}", response_model=ProviderOut)
def get_provider(provider_id: int, db: Session = Depends(get_db)):
    provider = db.query(Provider).filter(Provider.id == provider_id, Provider.is_verified.is_(True)).first()
    if not provider:
        raise HTTPException(status_code=404, detail="Provider not found")
    return to_provider_out(provider)


@router.get("/{provider_id}/reviews")
def get_provider_reviews(provider_id: int, db: Session = Depends(get_db)):
    provider = db.query(Provider).filter(Provider.id == provider_id, Provider.is_verified.is_(True)).first()
    if not provider:
        raise HTTPException(status_code=404, detail="Provider not found")

    reviews = (
        db.query(Review, User.full_name)
        .join(User, Review.user_id == User.id)
        .filter(Review.provider_id == provider_id)
        .order_by(Review.created_at.desc())
        .all()
    )
    return [
        {
            "id": review.id,
            "provider_id": review.provider_id,
            "user_id": review.user_id,
            "user_name": full_name,
            "rating": review.rating,
            "comment": review.comment,
            "created_at": review.created_at,
        }
        for review, full_name in reviews
    ]


@router.get("/favorites/me")
def my_favorites(current_user: User = Depends(require_role("customer", "provider")), db: Session = Depends(get_db)):
    favorites = db.query(Favorite).filter(Favorite.user_id == current_user.id).all()
    provider_ids = [favorite.provider_id for favorite in favorites]
    providers = db.query(Provider).filter(Provider.id.in_(provider_ids)).all() if provider_ids else []
    return [to_provider_out(provider) for provider in providers]
