from fastapi import APIRouter

from app.api.v1.endpoints import auth, buyers, inquiries, products, quotations

api_router = APIRouter()
api_router.include_router(auth.router)
api_router.include_router(buyers.router)
api_router.include_router(products.router)
api_router.include_router(inquiries.router)
api_router.include_router(quotations.router)
