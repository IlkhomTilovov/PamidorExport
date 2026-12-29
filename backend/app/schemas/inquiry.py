import uuid

from pydantic import BaseModel, ConfigDict, EmailStr

from app.models.inquiry import InquiryStatus


class InquiryCreate(BaseModel):
    full_name: str
    company_name: str
    country: str
    email: EmailStr
    phone: str
    product_id: uuid.UUID | None = None
    required_quantity: str | None = None
    destination_city: str | None = None
    packaging_preference: str | None = None
    preferred_delivery_date: str | None = None
    additional_requirements: str | None = None


class InquiryOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: uuid.UUID
    inquiry_number: str
    full_name: str
    company_name: str
    country: str
    email: EmailStr
    phone: str
    product_id: uuid.UUID | None = None
    required_quantity: str | None = None
    destination_city: str | None = None
    packaging_preference: str | None = None
    preferred_delivery_date: str | None = None
    additional_requirements: str | None = None
    status: InquiryStatus


class InquiryStatusUpdate(BaseModel):
    status: InquiryStatus
