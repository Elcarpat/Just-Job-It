import { useEffect, useState } from "react";
import HeroSection from "../components/HeroSection";
import CompanyCard from "../components/CompanyCard";
import api from "../../api.config";
import axios from "axios";
import "../styles/components/_home.scss"

interface Company {
  id: number;
  name: string;
  description: string;
  profile_image?: string;
  headquarters?: string;
}

interface SearchParams {
  name?: string;
  location?: string;
}

export default function Home() {
  const [companies, setCompanies] = useState<Company[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string |null>(null);
  const [searchParams, setSearchParams] = useState<SearchParams>({});

  useEffect(() => {
    const fetchCompanies = async () => {
      try{
        setLoading(true);
        const response = await api.get('/companies', { params: searchParams });
        setCompanies(response.data);
        setError(null);
      }catch (error) {
        setError(error instanceof axios.AxiosError ? error.message : 'Failed to fetch companies');
      } finally {
        setLoading(false);
      }
    };
    fetchCompanies();
  }, [searchParams]);

  const handleSearch = (params: SearchParams) => {
    setSearchParams(params);
  };

  return (
    <div className="home-page">
      <HeroSection onSearch={handleSearch} />
      {loading && <p className="loading">Loading companies...</p>}
      
      {error && <p className="error">Error: {error}</p>}
      
      {!loading && companies.length === 0 && !error && (
        <p className="no-companies">No companies found.</p>
      )}
      
      <div className="companies-container">
        {companies.map(company => (
          <CompanyCard key={company.id} company={company} />
        ))} 
      </div>
    </div>
  );
}
