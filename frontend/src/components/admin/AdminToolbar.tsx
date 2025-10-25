import type { ChangeEvent } from "react";

type Props = {
  query: string;
  onQueryChange: (q: string) => void;
  onRefresh: () => void;
  onNew: () => void;
  loading?: boolean;
};

export default function AdminToolbar({
  query,
  onQueryChange,
  onRefresh,
  onNew,
  loading,
}: Props) {
  const handleInput = (e: ChangeEvent<HTMLInputElement>) =>
    onQueryChange(e.target.value);

  return (
    <div className="admin-actions">
      <input
        className="admin-actions__search"
        placeholder="Search name, website, HQ…"
        value={query}
        onChange={handleInput}
      />
      <button
        type="button"
        className="btn"
        onClick={onRefresh}
        disabled={!!loading}
      >
        {loading ? "Loading..." : "Refresh"}
      </button>
      <button
        type="button"
        className="btn btn--primary admin-actions__new"
        onClick={onNew}
      >
        New company
      </button>
    </div>
  );
}
