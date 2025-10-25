import type { Company } from "../../hooks/useCompanies";

type Props = {
  items: Company[];
  loading?: boolean;
  onEdit: (c: Company) => void;
  onDelete: (id: number) => void;
};

export default function CompaniesTable({
  items,
  loading,
  onEdit,
  onDelete,
}: Props) {
  return (
    <div className="table-wrapper">
      <table className="table">
        <thead>
          <tr>
            <th className="col--id">ID</th>
            <th>Name</th>
            <th>Website</th>
            <th>Headquarters</th>
            <th className="col--actions">Actions</th>
          </tr>
        </thead>
        <tbody>
          {!loading && items.length === 0 && (
            <tr>
              <td colSpan={5} className="table__empty">
                No companies found.
              </td>
            </tr>
          )}
          {items.map((c) => (
            <tr key={c.id}>
              <td>{c.id}</td>
              <td>{c.name}</td>
              <td>
                {c.website ? (
                  <a href={c.website} target="_blank" rel="noreferrer">
                    {c.website}
                  </a>
                ) : (
                  <span className="muted">—</span>
                )}
              </td>
              <td>{c.headquarters ?? <span className="muted">—</span>}</td>
              <td className="table__actions">
                <button type="button" className="btn" onClick={() => onEdit(c)}>
                  Edit
                </button>
                <button
                  type="button"
                  className="btn btn--danger btn--spaced"
                  onClick={() => onDelete(c.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
          {loading && (
            <tr>
              <td colSpan={5} className="table__empty">
                Loading…
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
