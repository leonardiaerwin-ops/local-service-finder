from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.core.deps import require_role
from app.db.database import get_db
from app.models.category import Category
from app.models.provider import Provider
from app.models.report import Report
from app.models.review import Review
from app.models.user import User

router = APIRouter(prefix="/api/admin", tags=["admin"])


@router.get("/dashboard")
def admin_dashboard(_: User = Depends(require_role("admin")), db: Session = Depends(get_db)):
    return {
        "total_users": db.query(User).count(),
        "total_providers": db.query(Provider).count(),
        "total_categories": db.query(Category).count(),
        "total_reviews": db.query(Review).count(),
        "reported_listings": db.query(Report).count(),
    }


@router.get("/providers")
def list_all_providers(_: User = Depends(require_role("admin")), db: Session = Depends(get_db)):
    providers = db.query(Provider).order_by(Provider.created_at.desc()).all()
    return [
        {
            "id": provider.id,
            "name": provider.business_name_or_provider_name,
            "category": provider.category.name if provider.category else "",
            "barangay": provider.barangay,
            "is_verified": provider.is_verified,
            "phone": provider.phone,
        }
        for provider in providers
    ]


@router.patch("/providers/{provider_id}/verify")
def verify_provider(provider_id: int, _: User = Depends(require_role("admin")), db: Session = Depends(get_db)):
    provider = db.query(Provider).filter(Provider.id == provider_id).first()
    if not provider:
        raise HTTPException(status_code=404, detail="Provider not found")
    provider.is_verified = True
    db.commit()
    return {"message": "Provider verified"}


@router.patch("/providers/{provider_id}/reject")
def reject_provider(provider_id: int, _: User = Depends(require_role("admin")), db: Session = Depends(get_db)):
    provider = db.query(Provider).filter(Provider.id == provider_id).first()
    if not provider:
        raise HTTPException(status_code=404, detail="Provider not found")
    provider.is_verified = False
    db.commit()
    return {"message": "Provider marked as unverified"}


@router.delete("/providers/{provider_id}")
def delete_provider(provider_id: int, _: User = Depends(require_role("admin")), db: Session = Depends(get_db)):
    provider = db.query(Provider).filter(Provider.id == provider_id).first()
    if not provider:
        raise HTTPException(status_code=404, detail="Provider not found")
    db.delete(provider)
    db.commit()
    return {"message": "Provider deleted"}


@router.get("/reports")
def list_reports(_: User = Depends(require_role("admin")), db: Session = Depends(get_db)):
    reports = db.query(Report).order_by(Report.created_at.desc()).all()
    return [
        {
            "id": report.id,
            "provider_id": report.provider_id,
            "provider_name": report.provider.business_name_or_provider_name if report.provider else "",
            "reason": report.reason,
            "status": report.status,
            "created_at": report.created_at,
        }
        for report in reports
    ]


@router.patch("/reports/{report_id}/resolve")
def resolve_report(report_id: int, _: User = Depends(require_role("admin")), db: Session = Depends(get_db)):
    report = db.query(Report).filter(Report.id == report_id).first()
    if not report:
        raise HTTPException(status_code=404, detail="Report not found")
    report.status = "resolved"
    db.commit()
    return {"message": "Report resolved"}


@router.delete("/reviews/{review_id}")
def delete_review(review_id: int, _: User = Depends(require_role("admin")), db: Session = Depends(get_db)):
    review = db.query(Review).filter(Review.id == review_id).first()
    if not review:
        raise HTTPException(status_code=404, detail="Review not found")
    db.delete(review)
    db.commit()
    return {"message": "Review deleted"}
