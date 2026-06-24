"use client";

import React, { useState } from "react";
import "../../styles/ongoings.scss";

// ── Mock Data ─────────────────────────────────────────────
const borrowedItems = [
  {
    id: "EQ-8542",
    name: "Profoto D2 Studio Light",
    image: null,
    owner: "Elias V.",
    ratePerDay: 45.2,
    daysLeft: 3,
    isDue: false,
    startDate: "Jun 18, 2026",
    endDate: "Jun 24, 2026",
    status: "active",
  },
  {
    id: "EQ-2201",
    name: "Hasselblad 500C/M",
    image: null,
    owner: "Marcus K.",
    ratePerDay: 125.0,
    daysLeft: 0,
    isDue: true,
    startDate: "Jun 14, 2026",
    endDate: "Jun 21, 2026",
    status: "due",
  },
];

const rentedOutItems = [
  {
    id: "EQ-3151",
    name: "Leica 35mm f/1.4 Lux",
    image: null,
    borrower: "Simi J.",
    revenueTotal: 340.0,
    ratePerDay: 68.0,
    daysElapsed: 5,
    status: "active",
    startDate: "Jun 16, 2026",
    endDate: "Jun 23, 2026",
  },
  {
    id: "EQ-4402",
    name: "DJI Ronin 4D",
    image: null,
    borrower: "Theo M.",
    revenueTotal: 210.0,
    ratePerDay: 70.0,
    daysElapsed: 3,
    status: "active",
    startDate: "Jun 19, 2026",
    endDate: "Jun 25, 2026",
  },
];

// ── Camera Placeholder SVG ────────────────────────────────
function ImagePlaceholder({ label }: { label: string }) {
  return (
    <div className="item-image-placeholder">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.2}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="2" y="6" width="20" height="14" rx="2" />
        <circle cx="12" cy="13" r="4" />
        <path d="M8 6l1.5-3h5L16 6" />
      </svg>
      <span>{label}</span>
    </div>
  );
}

// ── Status Badge ─────────────────────────────────────────
function StatusBadge({ daysLeft, isDue }: { daysLeft: number; isDue: boolean }) {
  if (isDue) {
    return <span className="status-badge due">DUE TODAY</span>;
  }
  return (
    <span className="status-badge active">
      {daysLeft} {daysLeft === 1 ? "DAY" : "DAYS"} LEFT
    </span>
  );
}

// ── Borrowed Card ─────────────────────────────────────────
function BorrowedCard({ item }: { item: (typeof borrowedItems)[0] }) {
  return (
    <div className={`ongoing-card borrowed-card ${item.isDue ? "is-due" : ""}`}>
      <div className="ongoing-card-image">
        {item.image ? (
          <img src={item.image} alt={item.name} />
        ) : (
          <ImagePlaceholder label={item.id} />
        )}
        <StatusBadge daysLeft={item.daysLeft} isDue={item.isDue} />
      </div>

      <div className="ongoing-card-body">
        <div className="card-ref">{item.id}</div>
        <h3 className="card-name">{item.name}</h3>

        <div className="card-meta-row">
          <div className="meta-item">
            <span className="meta-label">OWNER</span>
            <span className="meta-value">{item.owner}</span>
          </div>
          <div className="meta-item">
            <span className="meta-label">RATE</span>
            <span className="meta-value">${item.ratePerDay.toFixed(2)} / DAY</span>
          </div>
        </div>

        <div className="card-date-range">
          <span>{item.startDate}</span>
          <span className="date-arrow">→</span>
          <span>{item.endDate}</span>
        </div>

        <button className="card-action-btn return-btn">Confirm Return</button>
      </div>
    </div>
  );
}

// ── Rented Out Card ───────────────────────────────────────
function RentedOutCard({ item }: { item: (typeof rentedOutItems)[0] }) {
  return (
    <div className="ongoing-card rented-card">
      <div className="ongoing-card-image">
        {item.image ? (
          <img src={item.image} alt={item.name} />
        ) : (
          <ImagePlaceholder label={item.id} />
        )}
        <span className="status-badge rented">ACTIVE</span>
      </div>

      <div className="ongoing-card-body">
        <div className="card-ref">{item.id}</div>
        <h3 className="card-name">{item.name}</h3>

        <div className="card-meta-row">
          <div className="meta-item">
            <span className="meta-label">BORROWER</span>
            <span className="meta-value">{item.borrower}</span>
          </div>
          <div className="meta-item">
            <span className="meta-label">REVENUE</span>
            <span className="meta-value revenue">${item.revenueTotal.toFixed(0)} TOTAL</span>
          </div>
        </div>

        <div className="card-date-range">
          <span>{item.startDate}</span>
          <span className="date-arrow">→</span>
          <span>{item.endDate}</span>
        </div>

        <button className="card-action-btn complete-btn">Complete Order</button>
      </div>
    </div>
  );
}

// ── Empty State ───────────────────────────────────────────
function EmptyState({ label }: { label: string }) {
  return (
    <div className="ongoing-empty-state">
      <div className="empty-icon">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.2}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="12" cy="12" r="10" />
          <line x1="8" y1="12" x2="16" y2="12" />
        </svg>
      </div>
      <p>No {label} right now</p>
    </div>
  );
}

// ── Main Page ─────────────────────────────────────────────
export default function OngoingsPage() {
  const totalBorrowed = borrowedItems.length;
  const totalRented = rentedOutItems.length;
  const overdueCount = borrowedItems.filter((b) => b.isDue).length;

  return (
    <div className="ongoings-page">
      {/* ── Page Header ── */}
      <div className="ongoings-header">
        <div className="header-title-block">
          <span className="header-eyebrow">SYSTEM DASHBOARD</span>
          <h1 className="header-title">Active Engagements</h1>
          <p className="header-subtitle">
            Track your live borrowings and outbound rentals in real time.
          </p>
        </div>

        {/* ── Summary Chips ── */}
        <div className="ongoings-summary-chips">
          <div className="summary-chip">
            <span className="chip-count">{totalBorrowed}</span>
            <span className="chip-label">Borrowed</span>
          </div>
          <div className="summary-chip">
            <span className="chip-count">{totalRented}</span>
            <span className="chip-label">Renting Out</span>
          </div>
          {overdueCount > 0 && (
            <div className="summary-chip overdue">
              <span className="chip-count">{overdueCount}</span>
              <span className="chip-label">Overdue</span>
            </div>
          )}
        </div>
      </div>

      {/* ── Divider ── */}
      <div className="ongoings-divider" />

      {/* ── Borrowing Section ── */}
      <section className="ongoings-section">
        <div className="section-label-block">
          <div className="section-label-inner">
            <span className="section-tag">BORROWING</span>
            <span className="section-sub">INBOUND ASSETS</span>
          </div>
          <span className="section-count">{totalBorrowed}</span>
        </div>

        <div className="ongoing-cards-grid">
          {borrowedItems.length === 0 ? (
            <EmptyState label="borrowed items" />
          ) : (
            borrowedItems.map((item) => (
              <BorrowedCard key={item.id} item={item} />
            ))
          )}
        </div>
      </section>

      {/* ── Renting Out Section ── */}
      <section className="ongoings-section">
        <div className="section-label-block">
          <div className="section-label-inner">
            <span className="section-tag">RENTING OUT</span>
            <span className="section-sub">OUTBOUND ASSETS</span>
          </div>
          <span className="section-count">{totalRented}</span>
        </div>

        <div className="ongoing-cards-grid">
          {rentedOutItems.length === 0 ? (
            <EmptyState label="rented out items" />
          ) : (
            rentedOutItems.map((item) => (
              <RentedOutCard key={item.id} item={item} />
            ))
          )}
        </div>
      </section>
    </div>
  );
}
