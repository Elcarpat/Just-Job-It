import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import type { Company, CompanyForm } from "../../hooks/useCompanies";

export type ModalMode = "create" | "edit";

type Props = {
  open: boolean;
  mode: ModalMode;
  company: Company | null;
  loading: boolean;
  onClose: () => void;
  onSubmit: (values: CompanyForm) => void;
};

export default function CompanyModal({
  open,
  mode,
  company,
  loading,
  onClose,
  onSubmit,
}: Props) {
  const [values, setValues] = useState<CompanyForm>({
    name: "",
    website: "",
    description: "",
    headquarters: "",
  });

  useEffect(() => {
    if (mode === "edit" && company) {
      setValues({
        name: company.name ?? "",
        website: company.website ?? "",
        description: company.description ?? "",
        headquarters: company.headquarters ?? "",
      });
    } else if (mode === "create") {
      setValues({ name: "", website: "", description: "", headquarters: "" });
    }
  }, [mode, company]);

  if (!open) return null;

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => setValues((p) => ({ ...p, [e.target.name]: e.target.value }));

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSubmit(values);
  };

  return (
    <div className="modal-backdrop" aria-modal="true" role="dialog">
      <div className="modal">
        <header className="modal__header">
          <h3>
            {mode === "create"
              ? "Create a new company"
              : `Edit company – ${company?.name}`}
          </h3>
          <button
            type="button"
            className="btn btn--icon"
            onClick={onClose}
            aria-label="Close"
          >
            ✕
          </button>
        </header>

        <form onSubmit={handleSubmit} className="modal__body">
          <label>
            Name
            <input
              name="name"
              value={values.name}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Website
            <input
              name="website"
              value={values.website ?? ""}
              onChange={handleChange}
            />
          </label>

          <label>
            Headquarters
            <input
              name="headquarters"
              value={values.headquarters ?? ""}
              onChange={handleChange}
            />
          </label>

          <label>
            Description
            <textarea
              name="description"
              rows={5}
              value={values.description ?? ""}
              onChange={handleChange}
            />
          </label>

          <footer className="modal__footer">
            <button type="button" className="btn" onClick={onClose}>
              Cancel
            </button>
            <button
              type="submit"
              className="btn btn--primary"
              disabled={loading}
            >
              {loading ? "Saving..." : mode === "create" ? "Create" : "Save"}
            </button>
          </footer>
        </form>
      </div>
    </div>
  );
}
