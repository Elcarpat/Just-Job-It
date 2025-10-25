import { useCallback, useEffect, useMemo, useState } from "react";
import api from "../../api.config";

export type Role = "candidate" | "recruiter" | "admin";

export type User = {
  id: number;
  first_name: string;
  last_name: string;
  email: string;
  role?: Role;
  created_at?: string | null;
};

export function useUsers() {
  const [items, setItems] = useState<User[]>([]);
  const [loading, setLoading] = useState(false);
  const [query, setQuery] = useState("");

  const fetchAll = useCallback(async () => {
    setLoading(true);
    try {
      const { data } = await api.get<User[]>("/auth");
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
    return items.filter((u) =>
      [u.first_name, u.last_name, u.email]
        .filter(Boolean)
        .some((v) => String(v).toLowerCase().includes(q))
    );
  }, [items, query]);

  const remove = async (id: number) => {
    await api.delete(`/users/${id}`);
    setItems((prev) => prev.filter((u) => u.id !== id));
  };

  return { items, filtered, loading, query, setQuery, fetchAll, remove };
}
