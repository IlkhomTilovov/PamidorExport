import enum
import uuid

from sqlalchemy import Enum, ForeignKey, String
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.db.base_class import Base, TimestampMixin, UUIDMixin


class ExportOrderStatus(str, enum.Enum):
    CONFIRMED = "confirmed"
    IN_PRODUCTION = "in_production"
    QUALITY_CHECK = "quality_check"
    PACKED = "packed"
    IN_TRANSIT = "in_transit"
    DELIVERED = "delivered"
    CANCELLED = "cancelled"


class ExportOrder(UUIDMixin, TimestampMixin, Base):
    """Confirmed export order created from an accepted quotation."""

    __tablename__ = "export_orders"

    order_number: Mapped[str] = mapped_column(String(50), unique=True, index=True)
    quotation_id: Mapped[uuid.UUID] = mapped_column(ForeignKey("quotations.id", ondelete="RESTRICT"))
    buyer_id: Mapped[uuid.UUID] = mapped_column(ForeignKey("buyers.id", ondelete="RESTRICT"))

    status: Mapped[ExportOrderStatus] = mapped_column(
        Enum(ExportOrderStatus), default=ExportOrderStatus.CONFIRMED
    )

    quotation: Mapped["Quotation"] = relationship()
    buyer: Mapped["Buyer"] = relationship()
