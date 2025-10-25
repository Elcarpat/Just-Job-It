import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/components/_NotFound.scss';

const NotFound: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="not-found">
      <div className="not-found__container">
        <div className="not-found__content">
          <h1 className="not-found__title">404</h1>
          <h2 className="not-found__subtitle">Page not found</h2>
          <p className="not-found__description">
            Oops! The page you're looking for seems to have disappeared.
            It may have been moved or no longer exists.
          </p>
          
          <div className="not-found__actions">
            <button 
              className="btn btn--primary"
              onClick={() => navigate('/')}
            >
              Return to home
            </button>
            <button 
              className="btn btn--secondary"
              onClick={() => navigate(-1)}
            >
              Previous page
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotFound;