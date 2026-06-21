import React from "react";

interface AuthCardProps {
  title: string;
  description: string;
  children: React.ReactNode;
}

export default function AuthCard({ title, description, children }: AuthCardProps) {
  return (
    <div className="auth-card">
      <header className="card-header">
        <h1 className="card-title">{title}</h1>
        <div className="card-underline" />
        <p className="card-description">{description}</p>
      </header>
      {children}
    </div>
  );
}
