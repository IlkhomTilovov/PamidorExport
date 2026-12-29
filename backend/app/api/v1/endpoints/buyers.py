from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.core.security import hash_password
from app.db.session import get_db
from app.models.buyer import Buyer
from app.schemas.buyer import BuyerOut, BuyerRegister

router = APIRouter(prefix="/buyers", tags=["buyers"])


@router.post("/register", response_model=BuyerOut, status_code=status.HTTP_201_CREATED)
def register_buyer(payload: BuyerRegister, db: Session = Depends(get_db)) -> Buyer:
    existing = db.scalar(select(Buyer).where(Buyer.email == payload.email))
    if existing is not None:
        raise HTTPException(status_code=status.HTTP_409_CONFLICT, detail="Email already registered")

    buyer = Buyer(
        company_name=payload.company_name,
        country=payload.country,
        email=payload.email,
        phone=payload.phone,
        hashed_password=hash_password(payload.password),
    )
    db.add(buyer)
    db.commit()
    db.refresh(buyer)
    # TODO: send email verification link.
    return buyer
