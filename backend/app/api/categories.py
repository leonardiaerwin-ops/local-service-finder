from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.core.deps import require_role
from app.db.database import get_db
from app.models.category import Category
from app.schemas.category import CategoryOut

router = APIRouter(prefix="/api/categories", tags=["categories"])


@router.get("", response_model=list[CategoryOut])
def list_categories(db: Session = Depends(get_db)):
    return db.query(Category).order_by(Category.name.asc()).all()


@router.post("", response_model=CategoryOut)
def create_category(name: str, db: Session = Depends(get_db), _=Depends(require_role("admin"))):
    exists = db.query(Category).filter(Category.name.ilike(name.strip())).first()
    if exists:
        raise HTTPException(status_code=400, detail="Category already exists")
    category = Category(name=name.strip())
    db.add(category)
    db.commit()
    db.refresh(category)
    return category
