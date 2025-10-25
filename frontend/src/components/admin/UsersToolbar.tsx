import type { ChangeEvent } from "react";

type Props = {
  query: string;
  onQueryChange: (q: string) => void;
  onRefresh: () => void;
  loading?: boolean;
};

export default function UsersToolbar({
  query,
  onQueryChange,
  onRefresh,
  loading,
}: Props) {
  const handleInput = (e: ChangeEvent<HTMLInputElement>) =>
    onQueryChange(e.target.value);

  return (
    <div className="admin-actions">
      <input
        type="text"
        className="admin-actions__search"
        placeholder="Search name or email…"
        value={query}
        onChange={handleInput}
      />
      <button
        type="button"
        className="btn"
        onClick={onRefresh}
        disabled={!!loading}
      >
        {loading ? "Loading…" : "Refresh"}
      </button>
    </div>
  );
}
