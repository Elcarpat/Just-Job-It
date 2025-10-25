import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../../api.config";
import JobCard from "../components/JobCard";

const StaffSize = {
  ONE_TO_TEN: "1 à 10 salariés",
  ELEVEN_TO_FIFTY: "11 à 50 salariés",
  FIFTYONE_TO_TWOHUNDRED: "51 à 200 salariés",
  TWOHUNDREDONE_TO_FIVEHUNDRED: "201 à 500 salariés",
  FIVEHUNDREDONE_TO_THOUSAND: "501 à 1000 salariés",
  THOUSAND_PLUS: "1001+ salariés",
} as const;

type StaffSize = (typeof StaffSize)[keyof typeof StaffSize];

const getStaffSizeLabel = (size: StaffSize | undefined) => {
  if (!size) return "Unknow";
  return StaffSize[size as keyof typeof StaffSize] || "Unknow";
};

interface Job {
  id: number;
  company: string;
  title: string;
  location: string;
}

interface Companies {
  id: number;
  name: string;
  website?: string;
  description?: string;
  staff_size?: StaffSize;
  headquarters?: string;
  founded?: number;
  profile_image?: string;
  created_at?: Date;
  jobs?: Job[];
}

export default function Company() {
  const { id } = useParams<{ id: string }>();

  const [company, setCompanies] = useState<Companies | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchCompany = async () => {
      try {
        setLoading(true);
        const response = await api.get(`/companies/${id}`);
        setCompanies(response.data);
        setError(null);
      } catch (error) {
        setError("Failed to fetch company");
      } finally {
        setLoading(false);
      }
    };
    fetchCompany();
  }, []);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;
  if (!company) return <div>Company not found</div>;

  return (
    <section className="company-page">
      <div className="company-card">
        <div className="company-card__header">
          <div className="company-card__logo">
            <img src={company.profile_image} alt={`${company.name} logo`} />
          </div>
          <h2 className="company-card__name">{company.name}</h2>
        </div>

        <div className="company-card__meta">
          <div className="kv">
            <span className="kv__label">Website</span>
            <a
              className="kv__value kv__link"
              href={company.website}
              target="_blank"
              rel="noreferrer"
            >
              Visit the website
            </a>
          </div>

          <div className="kv">
            <span className="kv__label">Headquarters</span>
            <span className="kv__value">{company.headquarters}</span>
          </div>

          <div className="kv">
            <span className="kv__label">Staff Size</span>
            <span className="kv__value">
              {getStaffSizeLabel(company.staff_size)}
            </span>
          </div>

          <div className="kv">
            <span className="kv__label">Founded in</span>
            <span className="kv__value">{company.founded}</span>
          </div>
        </div>
      </div>

      <div className="company-desc">
        <h3 className="company-desc__title">Description of the company</h3>
        <p className="company-desc__text">{company.description}</p>
      </div>

      <div className="company-jobs">
        {company.jobs?.map((job) => (
          <JobCard key={job.id} job={job} />
        ))}
      </div>
    </section>
  );
}
