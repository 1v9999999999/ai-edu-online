"""自动批改 API"""

from fastapi import APIRouter

router = APIRouter()


@router.post("/submit")
async def submit_answer(assignment_id: str, answer: str):
    """提交答案并获取 AI 评分"""
    # TODO: 接入 LLM 进行自动批改
    return {
        "assignment_id": assignment_id,
        "score": 0,
        "feedback": "批改功能开发中",
        "answer": answer,
    }


@router.get("/result/{submission_id}")
async def get_grading_result(submission_id: str):
    """获取批改结果"""
    # TODO: 查询批改结果
    return {"submission_id": submission_id, "status": "pending"}
