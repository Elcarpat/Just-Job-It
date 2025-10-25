import SearchBar from "./SearchBar";

interface SearchParams {
  name: string;
  location: string;
}

interface HeroSectionProps {
  onSearch: (params: SearchParams) => void;
}

export default function HeroSection({ onSearch }: HeroSectionProps) {

  const handleSearch = (params: SearchParams) => {
    onSearch(params);
  };

  return (
    <section className="hero-section">
      <div className="hero-section__content">
        <div className="hero-section__left">
          <SearchBar onSearch={handleSearch} />
        </div>

        <div className="hero-section__right">
          <img
            src="/HeroImage.svg"
            alt="Just Job It illustration"
            className="hero-section__image"
          />
        </div>
      </div>
    </section>
  );
}
