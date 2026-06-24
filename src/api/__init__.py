"""API 路由聚合"""

from fastapi import APIRouter

from src.api import tutor, courses, grading

api_router = APIRouter()
api_router.include_router(tutor.router, prefix="/tutor", tags=["智能辅导"])
api_router.include_router(courses.router, prefix="/courses", tags=["课程管理"])
api_router.include_router(grading.router, prefix="/grading", tags=["自动批改"])
