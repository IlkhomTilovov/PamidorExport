import uuid
from datetime import datetime, timezone

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import func, select
from sqlalchemy.orm import Session

from app.api.deps import require_roles
from app.db.session import get_db
from app.models.quotation import Quotation, QuotationLine
from app.models.user import UserRole
from app.schemas.quotation import QuotationCreate, QuotationOut, QuotationStatusUpdate

router = APIRouter(prefix="/quotations", tags=["quotations"])

admin_roles = require_roles(UserRole.SUPER_ADMIN, UserRole.EXPORT_MANAGER)


def _generate_quotation_number(db: Session) -> str:
    year = datetime.now(timezone.utc).year
    prefix = f"PAM-QUO-{year}-"
    count = db.scalar(
        select(func.count()).select_from(Quotation).where(Quotation.quotation_number.like(f"{prefix}%"))
    )
    return f"{prefix}{(count or 0) + 1:04d}"


@router.post(
    "/admin",
    response_model=QuotationOut,
    status_code=status.HTTP_201_CREATED,
    dependencies=[Depends(admin_roles)],
)
def create_quotation(payload: QuotationCreate, db: Session = Depends(get_db)) -> Quotation:
    data = payload.model_dump(exclude={"lines"})
    quotation = Quotation(quotation_number=_generate_quotation_number(db), **data)
    quotation.lines = [QuotationLine(**line.model_dump()) for line in payload.lines]

    db.add(quotation)
    db.commit()
    db.refresh(quotation)
    # TODO: generate PDF commercial offer and store pdf_file_url via S3.
    return quotation


@router.get("/admin", response_model=list[QuotationOut], dependencies=[Depends(admin_roles)])
def list_quotations(db: Session = Depends(get_db)) -> list[Quotation]:
    return list(db.scalars(select(Quotation).order_by(Quotation.created_at.desc())))


@router.get("/admin/{quotation_id}", response_model=QuotationOut, dependencies=[Depends(admin_roles)])
def get_quotation(quotation_id: uuid.UUID, db: Session = Depends(get_db)) -> Quotation:
    quotation = db.get(Quotation, quotation_id)
    if quotation is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Quotation not found")
    return quotation


@router.patch(
    "/admin/{quotation_id}/status",
    response_model=QuotationOut,
    dependencies=[Depends(admin_roles)],
)
def update_quotation_status(
    quotation_id: uuid.UUID, payload: QuotationStatusUpdate, db: Session = Depends(get_db)
) -> Quotation:
    quotation = db.get(Quotation, quotation_id)
    if quotation is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Quotation not found")
    quotation.status = payload.status
    db.commit()
    db.refresh(quotation)
    return quotation
