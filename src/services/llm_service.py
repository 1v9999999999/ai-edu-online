"""LLM 服务封装"""

from openai import AsyncOpenAI
from src.core.config import settings


class LLMService:
    """大语言模型服务，统一封装 API 调用"""

    def __init__(self):
        self.client = AsyncOpenAI(
            api_key=settings.OPENAI_API_KEY,
            base_url=settings.OPENAI_BASE_URL,
        )
        self.model = settings.MODEL_NAME

    async def chat(self, messages: list[dict], temperature: float = 0.7) -> str:
        """通用对话接口"""
        response = await self.client.chat.completions.create(
            model=self.model,
            messages=messages,
            temperature=temperature,
        )
        return response.choices[0].message.content

    async def tutor(self, question: str, subject: str, context: str = "") -> str:
        """智能辅导"""
        system_prompt = (
            f"你是一位专业的{subject}老师。请用易懂的方式解答学生的问题，"
            "给出步骤清晰的解析，并在必要时提供延伸知识点。"
        )
        messages = [
            {"role": "system", "content": system_prompt},
        ]
        if context:
            messages.append({"role": "system", "content": f"参考资料：{context}"})
        messages.append({"role": "user", "content": question})
        return await self.chat(messages)

    async def grade(self, question: str, reference_answer: str, student_answer: str) -> dict:
        """自动批改"""
        messages = [
            {
                "role": "system",
                "content": (
                    "你是一位严谨的阅卷老师。请根据题目和参考答案，对学生答案进行评分。"
                    "返回 JSON 格式：{\"score\": 0-100, \"feedback\": \"评语\"}"
                ),
            },
            {
                "role": "user",
                "content": (
                    f"题目：{question}\n参考答案：{reference_answer}\n学生答案：{student_answer}"
                ),
            },
        ]
        result = await self.chat(messages, temperature=0.3)
        # TODO: 解析 JSON 结果
        return {"raw": result}


llm_service = LLMService()
