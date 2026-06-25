"use client";

import { useState, useEffect, useCallback } from "react";

interface Course {
  id: number;
  title: string;
  description: string;
  subject: string;
}

interface UseCoursesReturn {
  courses: Course[];
  loading: boolean;
  error: string | null;
  refresh: () => Promise<void>;
  create: (data: Omit<Course, "id">) => Promise<boolean>;
}

/**
 * 课程管理 Hook
 * 对接 /api/v1/courses/
 */
export function useCourses(): UseCoursesReturn {
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/v1/courses/");
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      setCourses(Array.isArray(data) ? data : data.items ?? []);
    } catch (err) {
      setError(err instanceof Error ? err.message : "获取课程列表失败");
    } finally {
      setLoading(false);
    }
  }, []);

  const create = useCallback(
    async (data: Omit<Course, "id">): Promise<boolean> => {
      try {
        const res = await fetch("/api/v1/courses/", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data),
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        await refresh();
        return true;
      } catch (err) {
        setError(err instanceof Error ? err.message : "创建课程失败");
        return false;
      }
    },
    [refresh]
  );

  useEffect(() => {
    refresh();
  }, [refresh]);

  return { courses, loading, error, refresh, create };
}
