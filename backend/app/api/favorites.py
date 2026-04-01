from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.core.deps import require_role
from app.db.database import get_db
from app.models.favorite import Favorite
from app.models.provider import Provider
from app.models.user import User

router = APIRouter(prefix="/api/favorites", tags=["favorites"])


@router.post("/{provider_id}")
def add_favorite(provider_id: int, current_user: User = Depends(require_role("customer", "provider")), db: Session = Depends(get_db)):
    provider = db.query(Provider).filter(Provider.id == provider_id, Provider.is_verified.is_(True)).first()
    if not provider:
        raise HTTPException(status_code=404, detail="Provider not found")

    existing = db.query(Favorite).filter(Favorite.user_id == current_user.id, Favorite.provider_id == provider_id).first()
    if existing:
        raise HTTPException(status_code=400, detail="Provider already in favorites")

    favorite = Favorite(user_id=current_user.id, provider_id=provider_id)
    db.add(favorite)
    db.commit()
    return {"message": "Added to favorites"}


@router.delete("/{provider_id}")
def remove_favorite(provider_id: int, current_user: User = Depends(require_role("customer", "provider")), db: Session = Depends(get_db)):
    favorite = db.query(Favorite).filter(Favorite.user_id == current_user.id, Favorite.provider_id == provider_id).first()
    if not favorite:
        raise HTTPException(status_code=404, detail="Favorite not found")

    db.delete(favorite)
    db.commit()
    return {"message": "Removed from favorites"}
