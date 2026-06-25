"use client";

import { useState, useCallback } from "react";

interface GradingResult {
  score: number;
  feedback: string;
  raw?: string;
}

interface UseGradingReturn {
  result: GradingResult | null;
  loading: boolean;
  error: string | null;
  submit: (params: {
    question: string;
    referenceAnswer: string;
    studentAnswer: string;
  }) => Promise<GradingResult | null>;
  reset: () => void;
}

/**
 * 自动批改 Hook
 * 对接 POST /api/v1/grading/submit
 */
export function useGrading(): UseGradingReturn {
  const [result, setResult] = useState<GradingResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const submit = useCallback(
    async (params: {
      question: string;
      referenceAnswer: string;
      studentAnswer: string;
    }): Promise<GradingResult | null> => {
      setLoading(true);
      setError(null);

      try {
        const res = await fetch("/api/v1/grading/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(params),
        });

        if (!res.ok) throw new Error(`HTTP ${res.status}`);

        const data = await res.json();
        const gradingResult: GradingResult = {
          score: data.score ?? 0,
          feedback: data.feedback ?? "",
          raw: data.raw,
        };
        setResult(gradingResult);
        return gradingResult;
      } catch (err) {
        setError(err instanceof Error ? err.message : "批改请求失败");
        return null;
      } finally {
        setLoading(false);
      }
    },
    []
  );

  const reset = useCallback(() => {
    setResult(null);
    setError(null);
  }, []);

  return { result, loading, error, submit, reset };
}
