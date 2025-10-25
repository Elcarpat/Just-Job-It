import { Link } from 'react-router-dom';

interface Job {
  id: number;
  company: string;
  title: string;
  location: string;
}

interface JobCardProps{
    job: Job
}

export default function JobCard({ job }: JobCardProps) {
  return (
    <article className="job-card">
      <div className="job-card__content">

        <div className="job-card__info">
          <h3 className="job-card__company">{job.company}</h3>
          <h4 className="job-card__title">{job.title}</h4>
          <p className="job-card__location">{job.location}</p>
        </div>
      </div>

      <Link to={`/job/${job.id}`} className="job-card__button">Search</Link>
    </article>
  );
}
