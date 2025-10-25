import { Link } from "react-router-dom";

interface Company {
  id: number;
  name: string;
  description?: string;
  logo?: string;
  headquarters?: string;
}

interface CompanyCardProps {
  company: Company;
}

export default function CompanyCard({ company }: CompanyCardProps) {
  return (
    <article className="job-card">
      <div className="job-card__content">

        <div className="job-card__info">
          <h3 className="job-card__company">{company.name}</h3>
          <h4 className="job-card__title">{company.description}</h4>
          <p className="job-card__location">{company.headquarters}</p>
        </div>
      </div>

      <Link to={`/companies/${company.id}`} className="job-card__button">Search</Link>
    </article>
  );
}
