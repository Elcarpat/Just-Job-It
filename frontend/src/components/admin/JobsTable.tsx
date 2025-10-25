import type { Job } from "../../hooks/useJobs";

type Props = {
  items: Job[];
  loading?: boolean;
  onEdit: (j: Job) => void;
  onDelete: (id: number) => void;
};

export default function JobsTable({ items, loading, onEdit, onDelete }: Props) {
  return (
    <div className="table-wrapper">
      <table className="table">
        <thead>
          <tr>
            <th className="col--id">ID</th>
            <th>Title</th>
            <th>Location</th>
            <th className="col--company">Company ID</th>
            <th className="col--actions">Actions</th>
          </tr>
        </thead>
        <tbody>
          {!loading && items.length === 0 && (
            <tr>
              <td colSpan={5} className="table__empty">
                No jobs found.
              </td>
            </tr>
          )}
          {items.map((j) => (
            <tr key={j.id}>
              <td>{j.id}</td>
              <td>{j.title}</td>
              <td>{j.location}</td>
              <td>{j.company_id}</td>
              <td className="table__actions">
                <button type="button" className="btn" onClick={() => onEdit(j)}>
                  Edit
                </button>
                <button
                  type="button"
                  className="btn btn--danger btn--spaced"
                  onClick={() => onDelete(j.id)}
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
