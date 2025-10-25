import React, { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import "../styles/components/_AuthRegister.scss";
import api from "../../api.config";
import { useNavigate, Link } from "react-router-dom";

interface SignInFormData {
  firstname: string;
  lastname: string;
  email: string;
  password: string;
}

interface FormErrors {
  firstname?: string;
  lastname?: string;
  email?: string;
  password?: string;
}

function capitalizeName(value: string): string {
  return value
    .toLowerCase()
    .split(/([ -])/g)
    .map((part) =>
      /^[A-Za-zÀ-ÖØ-öø-ÿ]+$/.test(part)
        ? part.charAt(0).toUpperCase() + part.slice(1)
        : part
    )
    .join("");
}

const AuthRegister: React.FC = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState<SignInFormData>({
    firstname: "",
    lastname: "",
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    const nextValue =
      name === "firstname" || name === "lastname"
        ? capitalizeName(value)
        : value;

    setFormData((prev) => ({
      ...prev,
      [name]: nextValue,
    }));

    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({
        ...prev,
        [name]: undefined,
      }));
    }
  };

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.firstname.trim()) {
      newErrors.firstname = "first name is required";
    }
    if (!formData.lastname.trim()) {
      newErrors.lastname = "Last name is required";
    }
    if (!formData.email.trim()) {
      newErrors.email = "email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Email invalide";
    }
    if (!formData.password) {
      newErrors.password = "password is required";
    } else if (formData.password.length < 6) {
      newErrors.password = "At least 6 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validateForm()) return;

    const payload = {
      ...formData,
      firstname: capitalizeName(formData.firstname.trim()),
      lastname: capitalizeName(formData.lastname.trim()),
    };

    try {
      await api.post("/auth/register", payload);
      navigate("/login");
    } catch (err) {
      console.error("Register error:", err);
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
        <h1 className="signin-title">Sign in!</h1>

        <form onSubmit={handleSubmit} className="signin-form" noValidate>
          <div className="form-group">
            <label htmlFor="firstname" className="form-label">
              Firstname
            </label>
            <input
              type="text"
              id="firstname"
              name="firstname"
              value={formData.firstname}
              onChange={handleChange}
              className={`form-input ${errors.firstname ? "error" : ""}`}
            />
            {errors.firstname && (
              <span className="error-message">{errors.firstname}</span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="lastname" className="form-label">
              Lastname
            </label>
            <input
              type="text"
              id="lastname"
              name="lastname"
              value={formData.lastname}
              onChange={handleChange}
              className={`form-input ${errors.lastname ? "error" : ""}`}
            />
            {errors.lastname && (
              <span className="error-message">{errors.lastname}</span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="email" className="form-label">
              Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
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
              onChange={handleChange}
              className={`form-input ${errors.password ? "error" : ""}`}
            />
            {errors.password && (
              <span className="error-message">{errors.password}</span>
            )}
          </div>

          <div className="form-actions">
            <button type="submit" className="btn-register">
              Register
            </button>
            <Link to="/login" className="btn-login">
              Log In
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AuthRegister;
