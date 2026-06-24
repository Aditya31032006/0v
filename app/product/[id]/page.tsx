"use client";

import React, { useState } from "react";
import "@/styles/product.scss";

export default function ProductDetailPage() {
  const [selectedInsurance, setSelectedInsurance] = useState("Full Structural Integrity ($45/day)");

  return (
    <div className="product-page">
      {/* ── Left: Main Content ── */}
      <div className="product-main">
        
        {/* Main Image */}
        <div className="product-image-container">
          <img 
            src="https://images.unsplash.com/photo-1617005082833-1eb58ea3ce8f?auto=format&fit=crop&q=80&w=1200&h=800" 
            alt="Leica M11 Digital Rangefinder" 
            className="main-image"
          />
          <div className="asset-id-badge">ASSET ID: EQ-9942-LX</div>
        </div>

        {/* Product Info */}
        <div className="product-header-badges">
          <div className="badge optics">PRECISION OPTICS</div>
          <div className="badge available">AVAILABLE</div>
        </div>

        <h1 className="product-title">
          Leica M11<br />
          <em>Digital Rangefinder</em>
        </h1>

        <p className="product-description">
          A masterpiece of structural integrity and optical engineering. The M11 features a triple-resolution sensor and iconic rangefinder aesthetics, curated for the discerning visual architect. This unit is provided in mint condition with a Summilux 35mm f/1.4 ASPH lens.
        </p>

        {/* Specs and Provenance Section */}
        <div className="product-specs-section">
          
          <div className="specs-col">
            <h3 className="section-title">TECHNICAL SPECIFICATION</h3>
            <div className="spec-table">
              <div className="spec-row">
                <span className="spec-label">SENSOR TYPE</span>
                <span className="spec-value">60MP CMOS BSI</span>
              </div>
              <div className="spec-row">
                <span className="spec-label">MOUNT TYPE</span>
                <span className="spec-value">LEICA M-MOUNT</span>
              </div>
              <div className="spec-row">
                <span className="spec-label">MAX ISO</span>
                <span className="spec-value">50,000</span>
              </div>
              <div className="spec-row">
                <span className="spec-label">STORAGE</span>
                <span className="spec-value">64GB INTERNAL + SD</span>
              </div>
            </div>
          </div>

          <div className="prov-col">
            <h3 className="section-title">PROVENANCE &amp; USAGE</h3>
            <div className="prov-content">
              Sourced from a verified professional studio in Berlin. Used exclusively for static architectural commissions. Includes original leather half-case and 3x lithium batteries.
            </div>
            <div className="prov-verified-badge">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                <polyline points="22 4 12 14.01 9 11.01" />
              </svg>
              VERIFIED STATUS: GRADE A+
            </div>
          </div>

        </div>

        {/* Timeline */}
        <div className="timeline-section">
          <h3 className="section-title">AVAILABILITY TIMELINE</h3>
          <div className="timeline-grid">
            <div className="timeline-day">
              <span className="day-label">OCT 21</span>
              <div className="day-indicator" />
            </div>
            <div className="timeline-day">
              <span className="day-label">OCT 22</span>
              <div className="day-indicator" />
            </div>
            <div className="timeline-day">
              <span className="day-label">OCT 23</span>
              <div className="day-indicator available" />
            </div>
            <div className="timeline-day">
              <span className="day-label">OCT 24</span>
              <div className="day-indicator available" />
            </div>
            <div className="timeline-day">
              <span className="day-label">OCT 25</span>
              <div className="day-indicator available" />
            </div>
            <div className="timeline-day">
              <span className="day-label">OCT 26</span>
              <div className="day-indicator available" />
            </div>
            <div className="timeline-day">
              <span className="day-label">OCT 27</span>
              <div className="day-indicator available" />
            </div>
          </div>
        </div>

      </div>

      {/* ── Right: Sidebar / Terminal ── */}
      <aside className="product-sidebar">
        
        <div className="rental-terminal">
          <h2 className="terminal-title">RENTAL TERMINAL</h2>
          
          <div className="terminal-price-row">
            <span className="price-amount">$245</span>
            <span className="price-unit">/ day</span>
          </div>

          <div className="terminal-field-group">
            <span className="field-label">DURATION</span>
            <div className="duration-picker">
              <div className="date-box">
                <span className="date-label">FROM</span>
                <span className="date-value">Oct 23, 2024</span>
              </div>
              <div className="date-box">
                <span className="date-label">TO</span>
                <span className="date-value">Oct 27, 2024</span>
              </div>
            </div>
          </div>

          <div className="terminal-field-group">
            <span className="field-label">INSURANCE COVERAGE</span>
            <div className="nl-select-wrapper" style={{ position: 'relative' }}>
              <select 
                className="insurance-select"
                value={selectedInsurance}
                onChange={(e) => setSelectedInsurance(e.target.value)}
              >
                <option>Full Structural Integrity ($45/day)</option>
                <option>Basic Coverage ($20/day)</option>
                <option>No Additional Insurance</option>
              </select>
            </div>
          </div>

          <div className="invoice-table">
            <div className="invoice-row">
              <span className="invoice-label">RENTAL (4 DAYS)</span>
              <span className="invoice-val">$980.00</span>
            </div>
            <div className="invoice-row">
              <span className="invoice-label">INSURANCE PREMIUM</span>
              <span className="invoice-val">$180.00</span>
            </div>
            <div className="invoice-row">
              <span className="invoice-label">NETWORK LOGISTICS</span>
              <span className="invoice-val">$42.50</span>
            </div>
          </div>

          <div className="total-row">
            <span className="total-label">TOTAL EXECUTION COST</span>
            <span className="total-val">$1,202.50</span>
          </div>

          <button className="fulfill-btn">FULFILL THIS RENTAL REQUEST</button>

          <p className="terminal-footer">ENCRYPTED P2P SMART CONTRACT SETTLEMENT</p>
        </div>

        <div className="guarantee-cards">
          <div className="g-card">
            <div className="g-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                <polyline points="22 4 12 14.01 9 11.01" />
              </svg>
            </div>
            <div className="g-text">
              <strong>STRUCTURAL GUARANTEE</strong>
              <p>Asset quality is algorithmically verified before dispatch.</p>
            </div>
          </div>
          <div className="g-card">
            <div className="g-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                <rect x="1" y="3" width="15" height="13" />
                <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
                <circle cx="5.5" cy="18.5" r="2.5" />
                <circle cx="18.5" cy="18.5" r="2.5" />
              </svg>
            </div>
            <div className="g-text">
              <strong>WHITE-GLOVE LOGISTICS</strong>
              <p>Insured courier delivery directly to your studio.</p>
            </div>
          </div>
        </div>

      </aside>
    </div>
  );
}
