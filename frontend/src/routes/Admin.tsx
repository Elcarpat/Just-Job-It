import { useState } from "react";

import {
  useCompanies,
  type Company,
  type CompanyForm,
} from "../hooks/useCompanies";
import AdminToolbar from "../components/admin/AdminToolbar";
import CompaniesTable from "../components/admin/CompaniesTable";
import CompanyModal, {
  type ModalMode as CompanyModalMode,
} from "../components/admin/CompanyModal";

import { useJobs, type Job, type JobForm } from "../hooks/useJobs";
import JobsToolbar from "../components/admin/JobsToolbar";
import JobsTable from "../components/admin/JobsTable";
import JobModal, { type JobModalMode } from "../components/admin/JobModal";

import { useUsers } from "../hooks/useUsers";
import UsersToolbar from "../components/admin/UsersToolbar";
import UsersTable from "../components/admin/UsersTable";

export default function Admin() {
  const {
    filtered: companies,
    loading: companiesLoading,
    saving: companiesSaving,
    query: companiesQuery,
    setQuery: setCompaniesQuery,
    fetchAll: fetchCompanies,
    create: createCompany,
    update: updateCompany,
    remove: removeCompany,
  } = useCompanies();

  const [companyModalOpen, setCompanyModalOpen] = useState(false);
  const [companyModalMode, setCompanyModalMode] =
    useState<CompanyModalMode>("create");
  const [editingCompany, setEditingCompany] = useState<Company | null>(null);

  const openCreateCompany = () => {
    setCompanyModalMode("create");
    setEditingCompany(null);
    setCompanyModalOpen(true);
  };
  const openEditCompany = (c: Company) => {
    setCompanyModalMode("edit");
    setEditingCompany(c);
    setCompanyModalOpen(true);
  };

  const submitCompany = async (values: CompanyForm) => {
    if (companyModalMode === "create") await createCompany(values);
    else if (editingCompany) await updateCompany(editingCompany.id, values);
    setCompanyModalOpen(false);
    setEditingCompany(null);
  };

  const deleteCompany = async (id: number) => {
    if (!confirm("Delete this company?")) return;
    await removeCompany(id);
  };

  const {
    filtered: jobs,
    loading: jobsLoading,
    saving: jobsSaving,
    query: jobsQuery,
    setQuery: setJobsQuery,
    fetchAll: fetchJobs,
    create: createJob,
    update: updateJob,
    remove: removeJob,
  } = useJobs();

  const [jobModalOpen, setJobModalOpen] = useState(false);
  const [jobModalMode, setJobModalMode] = useState<JobModalMode>("create");
  const [editingJob, setEditingJob] = useState<Job | null>(null);

  const openCreateJob = () => {
    setJobModalMode("create");
    setEditingJob(null);
    setJobModalOpen(true);
  };
  const openEditJob = (j: Job) => {
    setJobModalMode("edit");
    setEditingJob(j);
    setJobModalOpen(true);
  };

  const submitJob = async (values: JobForm) => {
    if (jobModalMode === "create") await createJob(values);
    else if (editingJob) await updateJob(editingJob.id, values);
    setJobModalOpen(false);
    setEditingJob(null);
  };

  const deleteJob = async (id: number) => {
    if (!confirm("Delete this job?")) return;
    await removeJob(id);
  };

  const {
    filtered: users,
    loading: usersLoading,
    query: usersQuery,
    setQuery: setUsersQuery,
    fetchAll: fetchUsers,
    remove: removeUser,
  } = useUsers();

  const deleteUser = async (id: number) => {
    if (!confirm("Delete this user?")) return;
    await removeUser(id);
  };

  return (
    <section className="admin-page stack-lg">
      <section className="admin-section">
        <header className="admin-section__header">
          <h1>Companies</h1>
          <AdminToolbar
            query={companiesQuery}
            onQueryChange={setCompaniesQuery}
            onRefresh={fetchCompanies}
            onNew={openCreateCompany}
            loading={companiesLoading}
          />
        </header>

        <CompaniesTable
          items={companies}
          loading={companiesLoading}
          onEdit={openEditCompany}
          onDelete={deleteCompany}
        />

        <CompanyModal
          open={companyModalOpen}
          mode={companyModalMode}
          company={editingCompany}
          loading={companiesSaving}
          onClose={() => {
            setCompanyModalOpen(false);
            setEditingCompany(null);
          }}
          onSubmit={submitCompany}
        />
      </section>

      <section className="admin-section">
        <header className="admin-section__header">
          <h1>Jobs</h1>
          <JobsToolbar
            query={jobsQuery}
            onQueryChange={setJobsQuery}
            onRefresh={fetchJobs}
            onNew={openCreateJob}
            loading={jobsLoading}
          />
        </header>

        <JobsTable
          items={jobs}
          loading={jobsLoading}
          onEdit={openEditJob}
          onDelete={deleteJob}
        />

        <JobModal
          open={jobModalOpen}
          mode={jobModalMode}
          job={editingJob}
          loading={jobsSaving}
          onClose={() => {
            setJobModalOpen(false);
            setEditingJob(null);
          }}
          onSubmit={submitJob}
        />
      </section>

      <section className="admin-section">
        <header className="admin-section__header">
          <h1>Users</h1>
          <UsersToolbar
            query={usersQuery}
            onQueryChange={setUsersQuery}
            onRefresh={fetchUsers}
            loading={usersLoading}
          />
        </header>

        <UsersTable
          items={users}
          loading={usersLoading}
          onDelete={deleteUser}
        />
      </section>
    </section>
  );
}
