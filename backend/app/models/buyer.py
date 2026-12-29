import uuid

from sqlalchemy import Boolean, ForeignKey, String
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.db.base_class import Base, TimestampMixin, UUIDMixin


class Buyer(UUIDMixin, TimestampMixin, Base):
    """Registered B2B buyer company."""

    __tablename__ = "buyers"

    company_name: Mapped[str] = mapped_column(String(255))
    country: Mapped[str] = mapped_column(String(100))
    email: Mapped[str] = mapped_column(String(255), unique=True, index=True)
    hashed_password: Mapped[str] = mapped_column(String(255))
    phone: Mapped[str | None] = mapped_column(String(50), nullable=True)
    is_email_verified: Mapped[bool] = mapped_column(Boolean, default=False)
    is_active: Mapped[bool] = mapped_column(Boolean, default=True)

    contacts: Mapped[list["BuyerContact"]] = relationship(back_populates="buyer")


class BuyerContact(UUIDMixin, TimestampMixin, Base):
    """Additional contact persons under a buyer company."""

    __tablename__ = "buyer_contacts"

    buyer_id: Mapped[uuid.UUID] = mapped_column(ForeignKey("buyers.id", ondelete="CASCADE"))
    full_name: Mapped[str] = mapped_column(String(255))
    position: Mapped[str | None] = mapped_column(String(100), nullable=True)
    email: Mapped[str | None] = mapped_column(String(255), nullable=True)
    phone: Mapped[str | None] = mapped_column(String(50), nullable=True)

    buyer: Mapped["Buyer"] = relationship(back_populates="contacts")
