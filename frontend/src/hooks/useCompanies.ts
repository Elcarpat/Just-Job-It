import { useCallback, useEffect, useMemo, useState } from "react";
import api from "../../api.config";

export type Company = {
  id: number;
  name: string;
  website?: string | null;
  description?: string | null;
  headquarters?: string | null;
  profile_image?: string | null;
  created_at?: string | null;
};

export type CompanyForm = {
  name: string;
  website?: string;
  description?: string;
  headquarters?: string;
};

export function useCompanies() {
  const [items, setItems] = useState<Company[]>([]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [query, setQuery] = useState("");

  const fetchAll = useCallback(async () => {
    setLoading(true);
    try {
      const { data } = await api.get<Company[]>("/companies");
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
    return items.filter((c) =>
      [c.name, c.website, c.headquarters]
        .filter(Boolean)
        .some((v) => String(v).toLowerCase().includes(q))
    );
  }, [items, query]);

  const create = async (payload: CompanyForm) => {
    setSaving(true);
    try {
      const { data } = await api.post<Company>("/companies", payload);
      setItems((prev) => [data, ...prev]);
    } finally {
      setSaving(false);
    }
  };

  const update = async (id: number, payload: CompanyForm) => {
    setSaving(true);
    try {
      await api.put(`/companies/${id}`, payload);
      setItems((prev) =>
        prev.map((c) => (c.id === id ? { ...c, ...payload } : c))
      );
    } finally {
      setSaving(false);
    }
  };

  const remove = async (id: number) => {
    await api.delete(`/companies/${id}`);
    setItems((prev) => prev.filter((c) => c.id !== id));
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
