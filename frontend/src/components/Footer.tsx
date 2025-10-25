import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="main-footer">
      <Link to="/">
        <img
          className="main-footer__logo"
          src="/footer-logo.svg"
          alt="Logo Just Job It!"
        />
      </Link>
      <div className="main-footer__title">
        Connecting talent and opportunity — find your perfect match with Just
        Job It.
      </div>
      <div className="main-footer__secondContainer">
        <p>Strasbourg, 67000</p>
        <p>© 2025 Just Job It! – All rights reserved</p>
        <p>contact@justjobit.com</p>
      </div>
    </footer>
  );
}
