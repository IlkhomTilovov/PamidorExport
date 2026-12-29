import enum

from sqlalchemy import Boolean, Enum, String
from sqlalchemy.orm import Mapped, mapped_column

from app.db.base_class import Base, TimestampMixin, UUIDMixin


class UserRole(str, enum.Enum):
    SUPER_ADMIN = "super_admin"
    EXPORT_MANAGER = "export_manager"
    FARM_MANAGER = "farm_manager"
    QUALITY_INSPECTOR = "quality_inspector"
    WAREHOUSE_MANAGER = "warehouse_manager"
    FINANCE_MANAGER = "finance_manager"


class User(UUIDMixin, TimestampMixin, Base):
    """Internal staff / admin panel account."""

    __tablename__ = "users"

    full_name: Mapped[str] = mapped_column(String(255))
    email: Mapped[str] = mapped_column(String(255), unique=True, index=True)
    hashed_password: Mapped[str] = mapped_column(String(255))
    role: Mapped[UserRole] = mapped_column(Enum(UserRole), default=UserRole.EXPORT_MANAGER)
    is_active: Mapped[bool] = mapped_column(Boolean, default=True)
