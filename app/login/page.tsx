"use client";

import React from "react";
import Link from "next/link";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import { useForm } from "../../hooks/useForm";
import useAuth from "../../hooks/useAuth";
import AuthLayout from "../../components/auth/AuthLayout";
import AuthCard from "../../components/auth/AuthCard";
import AuthInput from "../../components/auth/AuthInput";
import AuthButton from "../../components/auth/AuthButton";
import "../../styles/auth.scss";

export default function Login() {
  const { formValues, handleChange } = useForm({ email: "", password: "" });
  const { LoginUser, loading } = useAuth();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    LoginUser(formValues);
  };

  const forgotKeyLink = (
    <Link href="#" className="forgot-link">
      Forgot Key?
    </Link>
  );

  return (
    <AuthLayout footerStyle="signin">
      <ToastContainer position="top-right" autoClose={3000} theme="dark" />

      <AuthCard
        title="Sign In"
        description="Enter your credentials to access the secure marketplace."
      >
        <form className="auth-form" onSubmit={handleSubmit}>
          {/* Identification Input */}
          <AuthInput
            id="login-email"
            name="email"
            label="Identification"
            type="text"
            placeholder="USERNAME OR EMAIL"
            value={formValues.email}
            required
            onChange={handleChange}
            icon="user"
            autoComplete="email"
          />

          {/* Password Input */}
          <AuthInput
            id="login-password"
            name="password"
            label="Security Key"
            type="password"
            placeholder="••••••••"
            value={formValues.password}
            required
            onChange={handleChange}
            icon="key"
            rightLabel={forgotKeyLink}
            autoComplete="current-password"
          />

          {/* Authorize Button */}
          <AuthButton type="submit" loading={loading}>
            Authorize Access
          </AuthButton>

          {/* Divider */}
          <div className="auth-divider">
            <span>or</span>
          </div>

          {/* Request Membership */}
          <div className="auth-text-btn-container">
            <Link href="/register" className="auth-text-btn">
              Request Membership
            </Link>
          </div>
        </form>
      </AuthCard>
    </AuthLayout>
  );
}
