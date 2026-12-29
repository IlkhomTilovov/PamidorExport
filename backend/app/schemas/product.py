import uuid

from pydantic import BaseModel, ConfigDict

from app.models.product import AvailabilityStatus


class ProductImageOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: uuid.UUID
    file_url: str
    alt_text: str | None = None
    sort_order: int


class ProductCategoryOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: uuid.UUID
    name: str
    slug: str


class ProductListItem(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: uuid.UUID
    name: str
    slug: str
    variety: str | None = None
    grade: str | None = None
    packaging_options: str | None = None
    availability_status: AvailabilityStatus
    images: list[ProductImageOut] = []


class ProductDetail(ProductListItem):
    sku: str
    description: str | None = None
    country_of_origin: str
    growing_location: str | None = None
    color: str | None = None
    size_caliber: str | None = None
    minimum_order_quantity: str | None = None
    harvest_season: str | None = None
    technical_specifications: str | None = None
    seo_title: str | None = None
    seo_description: str | None = None
    category: ProductCategoryOut | None = None


class ProductCreate(BaseModel):
    category_id: uuid.UUID | None = None
    name: str
    slug: str
    sku: str
    variety: str | None = None
    description: str | None = None
    country_of_origin: str = "Uzbekistan"
    growing_location: str | None = None
    color: str | None = None
    size_caliber: str | None = None
    grade: str | None = None
    packaging_options: str | None = None
    minimum_order_quantity: str | None = None
    harvest_season: str | None = None
    technical_specifications: str | None = None
    availability_status: AvailabilityStatus = AvailabilityStatus.COMING_SOON
    seo_title: str | None = None
    seo_description: str | None = None
    is_published: bool = False


class ProductUpdate(ProductCreate):
    name: str | None = None
    slug: str | None = None
    sku: str | None = None
    country_of_origin: str | None = None
