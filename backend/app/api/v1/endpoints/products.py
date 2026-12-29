import uuid

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.api.deps import require_roles
from app.db.session import get_db
from app.models.product import Product
from app.models.user import UserRole
from app.schemas.product import ProductCreate, ProductDetail, ProductListItem, ProductUpdate

router = APIRouter(prefix="/products", tags=["products"])

admin_roles = require_roles(UserRole.SUPER_ADMIN, UserRole.EXPORT_MANAGER)


@router.get("", response_model=list[ProductListItem])
def list_public_products(db: Session = Depends(get_db)) -> list[Product]:
    stmt = select(Product).where(Product.is_published.is_(True)).order_by(Product.sort_order)
    return list(db.scalars(stmt))


@router.get("/{slug}", response_model=ProductDetail)
def get_product(slug: str, db: Session = Depends(get_db)) -> Product:
    product = db.scalar(select(Product).where(Product.slug == slug, Product.is_published.is_(True)))
    if product is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Product not found")
    return product


@router.get("/admin/all", response_model=list[ProductDetail], dependencies=[Depends(admin_roles)])
def list_all_products(db: Session = Depends(get_db)) -> list[Product]:
    return list(db.scalars(select(Product).order_by(Product.sort_order)))


@router.post(
    "/admin",
    response_model=ProductDetail,
    status_code=status.HTTP_201_CREATED,
    dependencies=[Depends(admin_roles)],
)
def create_product(payload: ProductCreate, db: Session = Depends(get_db)) -> Product:
    product = Product(**payload.model_dump())
    db.add(product)
    db.commit()
    db.refresh(product)
    return product


@router.patch(
    "/admin/{product_id}",
    response_model=ProductDetail,
    dependencies=[Depends(admin_roles)],
)
def update_product(product_id: uuid.UUID, payload: ProductUpdate, db: Session = Depends(get_db)) -> Product:
    product = db.get(Product, product_id)
    if product is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Product not found")

    for field, value in payload.model_dump(exclude_unset=True).items():
        setattr(product, field, value)

    db.commit()
    db.refresh(product)
    return product


@router.delete(
    "/admin/{product_id}",
    status_code=status.HTTP_204_NO_CONTENT,
    dependencies=[Depends(admin_roles)],
)
def delete_product(product_id: uuid.UUID, db: Session = Depends(get_db)) -> None:
    product = db.get(Product, product_id)
    if product is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Product not found")
    db.delete(product)
    db.commit()
