import enum
import uuid

from sqlalchemy import Enum, ForeignKey, String, Text
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.db.base_class import Base, TimestampMixin, UUIDMixin


class InquiryStatus(str, enum.Enum):
    NEW = "new"
    IN_REVIEW = "in_review"
    QUOTED = "quoted"
    CLOSED = "closed"


class Inquiry(UUIDMixin, TimestampMixin, Base):
    """Quick inquiry / 'Request a Quote' submission, with or without a buyer account."""

    __tablename__ = "inquiries"

    inquiry_number: Mapped[str] = mapped_column(String(50), unique=True, index=True)

    buyer_id: Mapped[uuid.UUID | None] = mapped_column(
        ForeignKey("buyers.id", ondelete="SET NULL"), nullable=True
    )
    product_id: Mapped[uuid.UUID | None] = mapped_column(
        ForeignKey("products.id", ondelete="SET NULL"), nullable=True
    )

    full_name: Mapped[str] = mapped_column(String(255))
    company_name: Mapped[str] = mapped_column(String(255))
    country: Mapped[str] = mapped_column(String(100))
    email: Mapped[str] = mapped_column(String(255))
    phone: Mapped[str] = mapped_column(String(50))

    required_quantity: Mapped[str | None] = mapped_column(String(100), nullable=True)
    destination_city: Mapped[str | None] = mapped_column(String(150), nullable=True)
    packaging_preference: Mapped[str | None] = mapped_column(String(255), nullable=True)
    preferred_delivery_date: Mapped[str | None] = mapped_column(String(100), nullable=True)
    additional_requirements: Mapped[str | None] = mapped_column(Text, nullable=True)

    status: Mapped[InquiryStatus] = mapped_column(Enum(InquiryStatus), default=InquiryStatus.NEW)

    buyer: Mapped["Buyer | None"] = relationship()
    product: Mapped["Product | None"] = relationship()
    quotations: Mapped[list["Quotation"]] = relationship(back_populates="inquiry")
