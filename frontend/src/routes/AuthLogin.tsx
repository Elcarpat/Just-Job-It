import React, { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import "../styles/components/_AuthRegister.scss";
import api from "../../api.config";
import { useNavigate, useLocation, Link } from "react-router-dom";
import { setAuth } from "../utils/auth";
import type { AxiosError } from "axios";

interface LoginFormData {
  email: string;
  password: string;
}

interface FormErrors {
  email?: string;
  password?: string;
  server?: string;
}

interface LoginResponse {
  token: string;
  user: {
    id: number;
    email: string;
    first_name?: string;
    last_name?: string;
  };
}

const AuthLogin: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo = (location.state as { from?: string } | null)?.from || "/";

  const [formData, setFormData] = useState<LoginFormData>({
    email: "",
    password: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [loading, setLoading] = useState(false);

  const onInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((p) => ({ ...p, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((p) => ({ ...p, [name]: undefined, server: undefined }));
    }
  };

  const validateForm = (): boolean => {
    const e: FormErrors = {};
    if (!formData.email.trim()) e.email = "email is required";
    else if (!/\S+@\S+\.\S+/.test(formData.email)) e.email = "Invalid email";
    if (!formData.password) e.password = "password is required";
    else if (formData.password.length < 6) e.password = "At least 6 characters";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validateForm()) return;

    setLoading(true);
    setErrors((p) => ({ ...p, server: undefined }));

    try {
      const resp = await api.put<LoginResponse>("/auth/login", formData);

      setAuth(resp.data.token, resp.data.user);
      navigate(redirectTo);
    } catch (error) {
      let message = "Login failed";
      if (error instanceof Error) {
        message = error.message;
      }
      const ax = error as AxiosError;
      const body = ax.response?.data as
        | { message?: string; error?: string }
        | undefined;
      if (body?.error || body?.message) {
        message = body.error ?? body.message!;
      }
      setErrors((p) => ({ ...p, server: message }));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="signin-container">
      <div className="signin-illustration">
        <img
          src="/SignLog.png"
          alt="Illustration of a woman with glasses and a folder"
          className="illustration-image"
        />
      </div>

      <div className="signin-form-wrapper">
        <h1 className="signin-title">Log in!</h1>

        <form onSubmit={handleSubmit} className="signin-form" noValidate>
          <div className="form-group">
            <label htmlFor="email" className="form-label">
              Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={onInputChange}
              className={`form-input ${errors.email ? "error" : ""}`}
            />
            {errors.email && (
              <span className="error-message">{errors.email}</span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="password" className="form-label">
              Password
            </label>
            <input
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={onInputChange}
              className={`form-input ${errors.password ? "error" : ""}`}
            />
            {errors.password && (
              <span className="error-message">{errors.password}</span>
            )}
          </div>

          {errors.server && (
            <p className="error-message" role="alert" aria-live="assertive">
              {errors.server}
            </p>
          )}

          <div className="form-actions">
            <button type="submit" className="btn-register" disabled={loading}>
              {loading ? "Loading..." : "Log In"}
            </button>
            <Link to="/register" className="btn-login">
              Sign In
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AuthLogin;
