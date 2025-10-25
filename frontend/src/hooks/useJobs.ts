import { useCallback, useEffect, useMemo, useState } from "react";
import api from "../../api.config";

export type Job = {
  id: number;
  title: string;
  description: string;
  location: string;
  company_id: number;
  created_at?: string | null;
};

export type JobForm = {
  title: string;
  description: string;
  location: string;
  company_id: number;
};

export function useJobs() {
  const [items, setItems] = useState<Job[]>([]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [query, setQuery] = useState("");

  const fetchAll = useCallback(async () => {
    setLoading(true);
    try {
      const { data } = await api.get<Job[]>("/jobs");
      setItems(data);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchAll();
  }, [fetchAll]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter((j) =>
      [j.title, j.location].some((v) => v.toLowerCase().includes(q))
    );
  }, [items, query]);

  const create = async (payload: JobForm) => {
    setSaving(true);
    try {
      const { data } = await api.post<Job>("/jobs", payload);
      setItems((prev) => [data, ...prev]);
    } finally {
      setSaving(false);
    }
  };

  const update = async (id: number, payload: JobForm) => {
    setSaving(true);
    try {
      await api.put(`/jobs/${id}`, payload);
      setItems((prev) =>
        prev.map((j) => (j.id === id ? { ...j, ...payload } : j))
      );
    } finally {
      setSaving(false);
    }
  };

  const remove = async (id: number) => {
    await api.delete(`/jobs/${id}`);
    setItems((prev) => prev.filter((j) => j.id !== id));
  };

  return {
    items,
    filtered,
    loading,
    saving,
    query,
    setQuery,
    fetchAll,
    create,
    update,
    remove,
  };
}
