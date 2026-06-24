"""智能辅导 API"""

from fastapi import APIRouter

router = APIRouter()


@router.post("/ask")
async def ask_question(question: str, subject: str = "general"):
    """AI 智能答疑接口"""
    # TODO: 接入 LLM 实现实时辅导
    return {
        "answer": "功能开发中",
        "question": question,
        "subject": subject,
    }


@router.get("/history/{user_id}")
async def get_tutor_history(user_id: str):
    """获取辅导历史记录"""
    # TODO: 从数据库查询历史记录
    return {"user_id": user_id, "history": []}
