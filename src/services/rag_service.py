"""RAG 检索增强生成服务"""

from pathlib import Path

import chromadb
from chromadb.config import Settings as ChromaSettings

from src.core.config import settings


class RAGService:
    """基于 ChromaDB 的知识库检索服务"""

    def __init__(self):
        persist_dir = Path(settings.CHROMA_PERSIST_DIR)
        persist_dir.mkdir(parents=True, exist_ok=True)
        self.client = chromadb.PersistentClient(
            path=str(persist_dir),
            settings=ChromaSettings(anonymized_telemetry=False),
        )
        self.collection = self.client.get_or_create_collection("edu_knowledge")

    def add_documents(self, documents: list[str], metadatas: list[dict] | None = None):
        """添加文档到知识库"""
        ids = [f"doc_{i}" for i in range(len(documents))]
        self.collection.add(
            documents=documents,
            metadatas=metadatas,
            ids=ids,
        )

    def search(self, query: str, top_k: int = 3) -> list[dict]:
        """检索相关文档"""
        results = self.collection.query(query_texts=[query], n_results=top_k)
        return [
            {"content": doc, "metadata": meta}
            for doc, meta in zip(
                results["documents"][0],
                results["metadatas"][0],
            )
        ]


rag_service = RAGService()
