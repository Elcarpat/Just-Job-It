import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import api from "../../../api.config";
import type { Job, JobForm } from "../../hooks/useJobs";

export type JobModalMode = "create" | "edit";

type CompanyOption = { id: number; name: string };

type Props = {
  open: boolean;
  mode: JobModalMode;
  job: Job | null;
  loading: boolean;
  onClose: () => void;
  onSubmit: (values: JobForm) => void;
};

export default function JobModal({
  open,
  mode,
  job,
  loading,
  onClose,
  onSubmit,
}: Props) {
  const [values, setValues] = useState<JobForm>({
    title: "",
    description: "",
    location: "",
    company_id: 0,
  });

  const [companies, setCompanies] = useState<CompanyOption[]>([]);
  const [listLoading, setListLoading] = useState(false);

  useEffect(() => {
    if (!open) return;

    const fetchCompanies = async (): Promise<void> => {
      setListLoading(true);
      try {
        const { data } = await api.get<CompanyOption[]>("/companies");

        const validCompanies = data
          .filter(
            (item): item is CompanyOption =>
              typeof item.id === "number" && typeof item.name === "string"
          )
          .map((item) => ({ id: item.id, name: item.name }));

        setCompanies(validCompanies);
      } finally {
        setListLoading(false);
      }
    };

    fetchCompanies();
  }, [open]);

  useEffect(() => {
    if (mode === "edit" && job) {
      setValues({
        title: job.title,
        description: job.description,
        location: job.location,
        company_id: job.company_id,
      });
    } else if (mode === "create") {
      setValues({ title: "", description: "", location: "", company_id: 0 });
    }
  }, [mode, job]);

  if (!open) return null;

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ): void => {
    const { name, value } = e.target;
    setValues((p) => ({
      ...p,
      [name]: name === "company_id" ? Number(value) : value,
    }));
  };

  const handleSubmit = (e: FormEvent): void => {
    e.preventDefault();
    onSubmit(values);
  };

  return (
    <div className="modal-backdrop" aria-modal="true" role="dialog">
      <div className="modal">
        <header className="modal__header">
          <h3>
            {mode === "create"
              ? "Create a new job"
              : `Edit job – ${job?.title ?? ""}`}
          </h3>
          <button onClick={onClose} aria-label="Close">
            ✕
          </button>
        </header>

        <form onSubmit={handleSubmit} className="modal__body">
          <label>
            Title
            <input
              name="title"
              value={values.title}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Location
            <input
              name="location"
              value={values.location}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Company
            <select
              name="company_id"
              value={values.company_id}
              onChange={handleChange}
              required
              disabled={listLoading}
            >
              <option value={0} disabled>
                {listLoading ? "Loading companies…" : "Select a company"}
              </option>
              {companies.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.id} — {c.name}
                </option>
              ))}
            </select>
          </label>

          <label>
            Description
            <textarea
              name="description"
              rows={6}
              value={values.description}
              onChange={handleChange}
              required
            />
          </label>

          <footer className="modal__footer">
            <button type="button" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" disabled={loading}>
              {loading ? "Saving…" : mode === "create" ? "Create" : "Save"}
            </button>
          </footer>
        </form>
      </div>
    </div>
  );
}
