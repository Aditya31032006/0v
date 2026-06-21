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

export default function Register() {
  const { formValues, handleChange } = useForm({
    name: "",
    username: "",
    email: "",
    password: "",
  });

  const { RegisterUser, loading } = useAuth();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    RegisterUser(formValues);
  };

  return (
    <AuthLayout footerStyle="register">
      <ToastContainer position="top-right" autoClose={3000} theme="dark" />

      <AuthCard
        title="Join the Network"
        description="Create your P2P credential to begin trading assets."
      >
        <form className="auth-form" onSubmit={handleSubmit}>
          {/* Full Name Input */}
          <AuthInput
            id="register-name"
            name="name"
            label="Full Name"
            type="text"
            placeholder="ALEXANDER VANCE"
            value={formValues.name}
            required
            onChange={handleChange}
            autoComplete="name"
          />

          {/* Username Input */}
          <AuthInput
            id="register-username"
            name="username"
            label="Username"
            type="text"
            placeholder="vance_arch"
            value={formValues.username}
            required
            onChange={handleChange}
            autoComplete="username"
          />

          {/* Email Address Input */}
          <AuthInput
            id="register-email"
            name="email"
            label="Email Address"
            type="email"
            placeholder="vance@network.io"
            value={formValues.email}
            required
            onChange={handleChange}
            autoComplete="email"
          />

          {/* Secure Password Input */}
          <AuthInput
            id="register-password"
            name="password"
            label="Secure Password"
            type="password"
            placeholder="••••••••••••"
            value={formValues.password}
            required
            onChange={handleChange}
            autoComplete="new-password"
          />

          {/* Establish Account Button */}
          <AuthButton type="submit" loading={loading} showArrow>
            Establish Account
          </AuthButton>

          {/* Card Footer Divider & Switch Link */}
          <footer className="card-footer">
            <span className="footer-label">Already registered?</span>
            <Link href="/login" className="auth-text-btn">
              Sign In
            </Link>
          </footer>
        </form>
      </AuthCard>
    </AuthLayout>
  );
}
