import enum
import uuid
from datetime import date

from sqlalchemy import Date, Enum, ForeignKey, Numeric, String, Text
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.db.base_class import Base, TimestampMixin, UUIDMixin


class QuotationStatus(str, enum.Enum):
    DRAFT = "draft"
    SENT = "sent"
    VIEWED = "viewed"
    ACCEPTED = "accepted"
    REJECTED = "rejected"
    EXPIRED = "expired"


class Incoterm(str, enum.Enum):
    EXW = "EXW"
    FCA = "FCA"
    FOB = "FOB"
    CPT = "CPT"
    CIP = "CIP"
    DAP = "DAP"
    DPU = "DPU"
    DDP = "DDP"


class Quotation(UUIDMixin, TimestampMixin, Base):
    """Commercial offer / quotation built by the Export Manager."""

    __tablename__ = "quotations"

    quotation_number: Mapped[str] = mapped_column(String(50), unique=True, index=True)

    inquiry_id: Mapped[uuid.UUID | None] = mapped_column(
        ForeignKey("inquiries.id", ondelete="SET NULL"), nullable=True
    )
    buyer_id: Mapped[uuid.UUID] = mapped_column(ForeignKey("buyers.id", ondelete="RESTRICT"))

    incoterm: Mapped[Incoterm | None] = mapped_column(Enum(Incoterm), nullable=True)
    payment_conditions: Mapped[str | None] = mapped_column(Text, nullable=True)
    delivery_destination: Mapped[str | None] = mapped_column(String(255), nullable=True)
    notes: Mapped[str | None] = mapped_column(Text, nullable=True)

    valid_until: Mapped[date | None] = mapped_column(Date, nullable=True)

    packaging_cost: Mapped[float] = mapped_column(Numeric(12, 2), default=0)
    logistics_cost: Mapped[float] = mapped_column(Numeric(12, 2), default=0)
    other_charges: Mapped[float] = mapped_column(Numeric(12, 2), default=0)

    status: Mapped[QuotationStatus] = mapped_column(Enum(QuotationStatus), default=QuotationStatus.DRAFT)

    pdf_file_url: Mapped[str | None] = mapped_column(String(1024), nullable=True)

    inquiry: Mapped["Inquiry | None"] = relationship(back_populates="quotations")
    buyer: Mapped["Buyer"] = relationship()
    lines: Mapped[list["QuotationLine"]] = relationship(
        back_populates="quotation", cascade="all, delete-orphan"
    )

    @property
    def product_subtotal(self) -> float:
        return sum(line.line_total for line in self.lines)

    @property
    def total_amount(self) -> float:
        return float(self.product_subtotal) + float(self.packaging_cost) + float(
            self.logistics_cost
        ) + float(self.other_charges)


class QuotationLine(UUIDMixin, TimestampMixin, Base):
    __tablename__ = "quotation_lines"

    quotation_id: Mapped[uuid.UUID] = mapped_column(ForeignKey("quotations.id", ondelete="CASCADE"))
    product_id: Mapped[uuid.UUID] = mapped_column(ForeignKey("products.id", ondelete="RESTRICT"))

    quantity: Mapped[float] = mapped_column(Numeric(12, 2))
    unit: Mapped[str] = mapped_column(String(50), default="kg")
    unit_price: Mapped[float] = mapped_column(Numeric(12, 2))

    quotation: Mapped["Quotation"] = relationship(back_populates="lines")
    product: Mapped["Product"] = relationship()

    @property
    def line_total(self) -> float:
        return float(self.quantity) * float(self.unit_price)
