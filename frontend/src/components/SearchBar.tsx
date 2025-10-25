import { useState } from 'react';


interface LoginFormData {
  name: string;
  location: string;
}

interface FormErrors {
  name?: string;
  location?: string;
}

interface SearchBarProps {
  onSearch: (params: LoginFormData) => void;
}

export default function SearchBar( { onSearch }: SearchBarProps) {
  const [formData, setFormData] = useState<LoginFormData>({
    name: '',
    location: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    if (errors[name as keyof FormErrors]) {
      setErrors(prev => ({
        ...prev,
        [name]: undefined
      }));
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      onSearch(formData);
    } catch (error) {
      console.error('Search failed:', error);
    }
    
  }

  return (
    <form onSubmit={handleSubmit} className="search-bar">
      <div className="search-bar__container">
        <input
          type="text"
          name='name'
          placeholder="Find a company!"
          className={`search-bar__input ${errors.name ? 'error' : ''}`}
          value={formData.name}
          onChange={handleChange}
        />
        <input
          type="text"
          name='location'
          placeholder="Location"
          className={`search-bar__input ${errors.location ? 'error' : ''}`}
          value={formData.location}
          onChange={handleChange}
        />
      </div>
      <button className="search-bar__button" type='submit'>Search</button>
    </form>
  );
}

