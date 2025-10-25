import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { clearAuth } from "../utils/auth";

export default function Header() {
  const { isAuthenticated, user } = useAuth();
  const navigate = useNavigate();

  const logout = () => {
    clearAuth();
    navigate("/");
  };

  return (
    <header className="main-header">
      <Link to="/">
        <img
          className="main-header__logo"
          src="/logo.svg"
          alt="Logo Just Job It!"
        />
      </Link>

      <div className="main-header__container">
        <p>About us</p>
        <p>Contact us</p>
        {!isAuthenticated ? (
          <Link to="/login" className="main-header__signin">
            Login
          </Link>
        ) : (
          <>
            <Link to="/profile" className="main-header__signin">
              {user?.first_name || "Profile"}
            </Link>
            <button onClick={logout} className="main-header__logout">
              Logout
            </button>
          </>
        )}
      </div>
    </header>
  );
}
