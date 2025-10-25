import type { User } from "../../hooks/useUsers";

type Props = {
  items: User[];
  loading?: boolean;
  onDelete: (id: number) => void;
};

export default function UsersTable({ items, loading, onDelete }: Props) {
  return (
    <div className="table-wrapper">
      <table className="table">
        <thead>
          <tr>
            <th className="col--id">ID</th>
            <th>First name</th>
            <th>Last name</th>
            <th>Email</th>
            <th className="col--role">Role</th>
            <th className="col--actions-narrow">Actions</th>
          </tr>
        </thead>
        <tbody>
          {!loading && items.length === 0 && (
            <tr>
              <td colSpan={6} className="table__empty">
                No users found.
              </td>
            </tr>
          )}

          {items.map((u) => (
            <tr key={u.id}>
              <td>{u.id}</td>
              <td>{u.first_name}</td>
              <td>{u.last_name}</td>
              <td>{u.email}</td>
              <td>{u.role ?? "—"}</td>
              <td>
                <button
                  type="button"
                  className="btn btn--danger"
                  onClick={() => {
                    if (confirm("Delete this user?")) onDelete(u.id);
                  }}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}

          {loading && (
            <tr>
              <td colSpan={6} className="table__empty">
                Loading…
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
