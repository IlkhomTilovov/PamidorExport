import uuid

from pydantic import BaseModel, ConfigDict, EmailStr


class BuyerRegister(BaseModel):
    company_name: str
    country: str
    email: EmailStr
    password: str
    phone: str | None = None


class BuyerOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: uuid.UUID
    company_name: str
    country: str
    email: EmailStr
    phone: str | None = None
    is_email_verified: bool
    is_active: bool
