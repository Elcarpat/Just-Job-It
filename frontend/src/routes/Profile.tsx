import "../styles/components/_profile.scss";
import React, { useEffect, useState } from "react";
import { getUser } from "../utils/auth";
import api from "../../api.config";
import { useNavigate } from "react-router-dom";

interface Application {
  id: number;
  job_id: number;
  status: string;
  cv_name: string;
  cv_size: number;
  cover_letter_name: string | null;
  cover_letter_size: number | null;
  created_at: string;
}

interface Job {
  title: string;
  company_id: number;
}

interface Company {
  name: string;
}

interface ApplicationWithDetails extends Application {
  jobTitle?: string;
  companyName?: string;
}

const ProfilePage: React.FC = () => {
  const profile = getUser();
  const navigate = useNavigate();
  const [applications, setApplications] = useState<ApplicationWithDetails[]>(
    []
  );
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchApply = async () => {
      try {
        setLoading(false);
        console.log(typeof profile?.id);
        const response = await api.get(`/applications/user/${profile?.id}`);
        const applicationsData: Application[] = response.data;
        const applicationsWithDetails = await Promise.all(
          applicationsData.map(async (app) => {
            try {
              const jobResponse = await api.get(`/jobs/${app.job_id}`);
              const job: Job = jobResponse.data;

              const companyResponse = await api.get(
                `/companies/${job.company_id}`
              );
              const company: Company = companyResponse.data;

              return {
                ...app,
                jobTitle: job.title,
                companyName: company.name,
              };
            } catch (err) {
              console.error(
                `Error fetching details for application ${app.id}:`,
                err
              );
              return {
                ...app,
                jobTitle: "N/A",
                companyName: "N/A",
              };
            }
          })
        );
        setApplications(applicationsWithDetails);
        setError(null);
      } catch (error) {
        setError("Failed to fetch applications");
      } finally {
        setLoading(false);
      }
    };
    fetchApply();
  }, []);

  const handleShowOffer = (id: number) => {
    navigate(`/job/${id}`);
  };

  return (
    <div className="profile-page">
      <div className="profile-section">
        <h2 className="section-title">My Profile</h2>
        <div className="profile-card">
          <div className="profile-item">
            <span className="profile-label">Firstname</span>
            <span className="profile-value">{profile?.first_name}</span>
          </div>
          <div className="profile-item">
            <span className="profile-label">Lastname</span>
            <span className="profile-value">{profile?.last_name}</span>
          </div>
          <div className="profile-item">
            <span className="profile-label">Email</span>
            <span className="profile-value">{profile?.email}</span>
          </div>
          <div className="profile-item">
            <span className="profile-label">Password</span>
            <span className="profile-value">******</span>
          </div>
        </div>
      </div>

      <div className="applications-section">
        <h2 className="section-title">My Applications</h2>
        {loading && <p>Chargement des candidatures...</p>}

        {error && <p className="error-message">{error}</p>}

        {!loading && !error && applications.length === 0 && (
          <p>Vous n'avez pas encore de candidatures.</p>
        )}
        <div className="applications-list">
          {applications.map((app) => (
            <div key={app.id} className="application-card">
              <div className="application-avatar">E</div>
              <div className="application-info">
                <p className="application-date">Send the {app.created_at ? new Date(app.created_at).toLocaleDateString() : "N/A"}</p>
                <p className="application-position">
                  {app.jobTitle} - {app.companyName}
                </p>
              </div>
              <button
                className="btn-show-offer"
                onClick={() => handleShowOffer(app.job_id)}
              >
                Show offer
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
