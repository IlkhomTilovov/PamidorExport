import uuid
from datetime import date

from pydantic import BaseModel, ConfigDict

from app.models.quotation import Incoterm, QuotationStatus


class QuotationLineCreate(BaseModel):
    product_id: uuid.UUID
    quantity: float
    unit: str = "kg"
    unit_price: float


class QuotationLineOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: uuid.UUID
    product_id: uuid.UUID
    quantity: float
    unit: str
    unit_price: float
    line_total: float


class QuotationCreate(BaseModel):
    inquiry_id: uuid.UUID | None = None
    buyer_id: uuid.UUID
    incoterm: Incoterm | None = None
    payment_conditions: str | None = None
    delivery_destination: str | None = None
    notes: str | None = None
    valid_until: date | None = None
    packaging_cost: float = 0
    logistics_cost: float = 0
    other_charges: float = 0
    lines: list[QuotationLineCreate]


class QuotationOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: uuid.UUID
    quotation_number: str
    buyer_id: uuid.UUID
    inquiry_id: uuid.UUID | None = None
    incoterm: Incoterm | None = None
    payment_conditions: str | None = None
    delivery_destination: str | None = None
    notes: str | None = None
    valid_until: date | None = None
    packaging_cost: float
    logistics_cost: float
    other_charges: float
    status: QuotationStatus
    pdf_file_url: str | None = None
    lines: list[QuotationLineOut] = []
    product_subtotal: float
    total_amount: float


class QuotationStatusUpdate(BaseModel):
    status: QuotationStatus
