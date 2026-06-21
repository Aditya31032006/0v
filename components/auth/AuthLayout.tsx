import React from "react";

interface AuthLayoutProps {
  children: React.ReactNode;
  subtitle?: string; // Logo subtitle
  infoColumns?: React.ReactNode; // Columns like PROVENANCE and INTEGRITY
  footerStyle?: "signin" | "register";
}

export default function AuthLayout({
  children,
  subtitle = "Architectural P2P Integrity",
  infoColumns,
  footerStyle = "signin",
}: AuthLayoutProps) {
  const currentYear = new Date().getFullYear();

  return (
    <main className="auth-page">
      {/* Logo / Brand Anchor */}
      <div className="auth-brand-logo">
        <span className="brand-title">EQUITY</span>
        {subtitle && <span className="brand-subtitle">{subtitle}</span>}
      </div>

      {/* Primary Card */}
      {children}

      {/* Optional Info Columns / Social Proof */}
      {infoColumns}
    </main>
  );
}
