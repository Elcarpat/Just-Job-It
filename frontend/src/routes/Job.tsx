import "../styles/components/_Job.scss";
import ApplyModal from "../components/btn-modal";
import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../../api.config";
import { getUser } from "../utils/auth";

interface Jobs {
  id: number;
  title: string;
  description: string;
  location: string;
  company_id: number;
  created_at: Date | null;
}

interface Companies {
  name: string;
  profile_image?: string;
}

export default function Jobs() {
  const { id } = useParams<{ id: string }>();
  const user = getUser(); 
  const [job, setJobs] = useState<Jobs | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [company, setCompanies] = useState<Companies | null>(null);

  useEffect(() => {
    const fetchJob = async () => {
      try {
        setLoading(true);
        const response = await api.get(`/jobs/${id}`);
        setJobs(response.data);
        const name = await api.get(`/companies/${response.data.company_id}`);
        setCompanies(name.data);
        setError(null);
      } catch (error) {
        setError("Failed to fetch job");
      } finally {
        setLoading(false);
      }
    };
    fetchJob();
  }, []);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;
  if (!job) return <div>Job not found</div>;

  return (
    <section className="jobs-page">
      <div className="job-cards">
        <div className="job-cards__main">
          <div className="job-cards__header">
            <div className="job-cards__logo">
              <img
                src={company?.profile_image}
                alt={`${company?.profile_image} logo`}
              />
            </div>
            <div className="job-cards__info">
              <div className="job-cards__company">
                {company?.name || "Unknown Company"}
              </div>
              <h2 className="job-cards__title">{job.title}</h2>
              <p>{job.location}</p>
            </div>
          </div>

          <div className="job-cards__actions">
            {user?.id && (
              <ApplyModal 
                user_id={user.id} 
                job_id={job.id}
              />
            )}

            <div className="job-cards__date">
              <svg
                className="job-cards__calendar-icon"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                <line x1="16" y1="2" x2="16" y2="6" />
                <line x1="8" y1="2" x2="8" y2="6" />
                <line x1="3" y1="10" x2="21" y2="10" />
              </svg>
              {job.created_at
                ? new Date(job.created_at).toLocaleDateString()
                : "N/A"}
            </div>
          </div>
        </div>
      </div>

      <div className="job-description">
        <h3 className="job-description__title">Job Description</h3>

        <div className="job-description__content">{job.description}</div>
      </div>
    </section>
  );
}
