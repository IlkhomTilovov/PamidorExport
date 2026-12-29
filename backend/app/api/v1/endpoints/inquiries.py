import uuid
from datetime import datetime, timezone

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import func, select
from sqlalchemy.orm import Session

from app.api.deps import require_roles
from app.db.session import get_db
from app.models.inquiry import Inquiry
from app.models.user import UserRole
from app.schemas.inquiry import InquiryCreate, InquiryOut, InquiryStatusUpdate

router = APIRouter(prefix="/inquiries", tags=["inquiries"])

admin_roles = require_roles(UserRole.SUPER_ADMIN, UserRole.EXPORT_MANAGER)


def _generate_inquiry_number(db: Session) -> str:
    year = datetime.now(timezone.utc).year
    prefix = f"PAM-REQ-{year}-"
    count = db.scalar(
        select(func.count()).select_from(Inquiry).where(Inquiry.inquiry_number.like(f"{prefix}%"))
    )
    return f"{prefix}{(count or 0) + 1:04d}"


@router.post("", response_model=InquiryOut, status_code=status.HTTP_201_CREATED)
def submit_inquiry(payload: InquiryCreate, db: Session = Depends(get_db)) -> Inquiry:
    inquiry = Inquiry(
        inquiry_number=_generate_inquiry_number(db),
        **payload.model_dump(),
    )
    db.add(inquiry)
    db.commit()
    db.refresh(inquiry)
    # TODO: notify export manager (email/Telegram) and send buyer confirmation email.
    return inquiry


@router.get("/admin", response_model=list[InquiryOut], dependencies=[Depends(admin_roles)])
def list_inquiries(db: Session = Depends(get_db)) -> list[Inquiry]:
    return list(db.scalars(select(Inquiry).order_by(Inquiry.created_at.desc())))


@router.patch(
    "/admin/{inquiry_id}/status",
    response_model=InquiryOut,
    dependencies=[Depends(admin_roles)],
)
def update_inquiry_status(
    inquiry_id: uuid.UUID, payload: InquiryStatusUpdate, db: Session = Depends(get_db)
) -> Inquiry:
    inquiry = db.get(Inquiry, inquiry_id)
    if inquiry is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Inquiry not found")
    inquiry.status = payload.status
    db.commit()
    db.refresh(inquiry)
    return inquiry
