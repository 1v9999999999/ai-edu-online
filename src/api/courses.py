"""课程管理 API"""

from fastapi import APIRouter

router = APIRouter()


@router.get("/")
async def list_courses():
    """获取课程列表"""
    # TODO: 从数据库查询课程
    return {"courses": []}


@router.get("/{course_id}")
async def get_course(course_id: str):
    """获取课程详情"""
    # TODO: 查询课程详情
    return {"course_id": course_id, "title": "示例课程", "lessons": []}


@router.post("/")
async def create_course(title: str, description: str):
    """创建新课程"""
    # TODO: 写入数据库
    return {"message": "课程创建成功", "title": title}
