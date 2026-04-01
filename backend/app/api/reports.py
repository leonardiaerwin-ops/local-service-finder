from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.core.deps import require_role
from app.db.database import get_db
from app.models.provider import Provider
from app.models.report import Report
from app.models.user import User
from app.schemas.report import ReportCreate

router = APIRouter(prefix="/api/providers/{provider_id}/reports", tags=["reports"])


@router.post("")
def create_report(
    provider_id: int,
    payload: ReportCreate,
    current_user: User = Depends(require_role("customer", "provider")),
    db: Session = Depends(get_db),
):
    provider = db.query(Provider).filter(Provider.id == provider_id).first()
    if not provider:
        raise HTTPException(status_code=404, detail="Provider not found")

    report = Report(reporter_user_id=current_user.id, provider_id=provider_id, reason=payload.reason)
    db.add(report)
    db.commit()
    db.refresh(report)
    return {"message": "Report submitted successfully", "report_id": report.id}
