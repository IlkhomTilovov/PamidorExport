"""Creates the initial super admin user. Run with: python -m app.seed"""

import os

from sqlalchemy import select

from app.core.security import hash_password
from app.db.session import SessionLocal
from app.models.user import User, UserRole


def run() -> None:
    email = os.environ.get("SEED_ADMIN_EMAIL", "admin@pamidor.com")
    password = os.environ.get("SEED_ADMIN_PASSWORD", "change-me")

    db = SessionLocal()
    try:
        existing = db.scalar(select(User).where(User.email == email))
        if existing:
            print(f"Admin user already exists: {email}")
            return

        user = User(
            full_name="Super Admin",
            email=email,
            hashed_password=hash_password(password),
            role=UserRole.SUPER_ADMIN,
        )
        db.add(user)
        db.commit()
        print(f"Created super admin: {email}")
    finally:
        db.close()


if __name__ == "__main__":
    run()
