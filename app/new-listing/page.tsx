"use client";

import React, { useState, useEffect, useRef } from "react";
import "../../styles/new-listing.scss";
import { useRouter } from "next/navigation";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

type Intent = "rent-out" | "looking" | null;

export default function NewListingPage() {
  const router = useRouter();
  const [intent, setIntent] = useState<Intent>(null);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [windows, setWindows] = useState([
    {
      id: "1",
      startDate: "",
      endDate: "",
      durationValue: "1",
      durationUnit: "Days",
      price: "0.00",
      insured: false,
    }
  ]);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [addresses, setAddresses] = useState<any[]>([]);
  const [selectedAddressId, setSelectedAddressId] = useState("");
  const [loading, setLoading] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const today = new Date().toISOString().split('T')[0];

  useEffect(() => {
    fetchAddresses();
  }, []);

  const fetchAddresses = async () => {
    try {
      const res = await fetch("/api/user/address");
      if (res.ok) {
        const data = await res.json();
        setAddresses(data.addresses || []);
        
        // Auto-select default address
        const defaultAddr = data.addresses?.find((a: any) => a.is_default);
        if (defaultAddr) {
          setSelectedAddressId(defaultAddr.id);
        } else if (data.addresses?.length > 0) {
          setSelectedAddressId(data.addresses[0].id);
        }
      }
    } catch (err) {
      console.error("Failed to load addresses:", err);
    }
  };

  const addWindow = () => {
    setWindows([...windows, {
      id: Date.now().toString(),
      startDate: "",
      endDate: "",
      durationValue: "1",
      durationUnit: "Days",
      price: "0.00",
      insured: false,
    }]);
  };

  const updateWindow = (id: string, field: string, value: any) => {
    setWindows(windows.map(w => w.id === id ? { ...w, [field]: value } : w));
  };

  const removeWindow = (id: string) => {
    if (windows.length > 1) {
      setWindows(windows.filter(w => w.id !== id));
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => setImagePreview(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent, mode: "draft" | "execute") => {
    e.preventDefault();

    if (mode === "draft") {
      toast.info("Draft mode is not implemented yet. Please select execute.");
      return;
    }

    if (!intent) {
      toast.error("Please select a Primary Intent");
      return;
    }

    if (!title.trim()) {
      toast.error("Please enter an item designation");
      return;
    }

    if (!description.trim()) {
      toast.error("Please enter a precise description");
      return;
    }

    if (!selectedAddressId) {
      toast.error("Please select or add an address first");
      return;
    }

    const selectedAddr = addresses.find(a => a.id === selectedAddressId);
    if (!selectedAddr) {
      toast.error("Invalid address selection");
      return;
    }

    // Map duration Unit (e.g. Days -> day)
    const pricing = windows.map(w => {
      const pricePerUnit = parseFloat(w.price) || 0;
      const unit = w.durationUnit.toLowerCase().replace(/s$/, ""); // Hours -> hour, Days -> day
      return { pricePerUnit, unit };
    });

    try {
      setLoading(true);

      const formData = new FormData();
      formData.append("title", title);
      formData.append("description", description);
      formData.append("city", selectedAddr.city || "Local Area");
      formData.append("pricing", JSON.stringify(pricing));
      if (imageFile) {
        formData.append("images", imageFile);
      }

      const res = await fetch("/api/listings", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();

      if (res.ok && data.success) {
        toast.success("Listing created successfully!");
        router.push("/");
      } else {
        toast.error(data.message || "Failed to create listing");
      }
    } catch (err: any) {
      toast.error("An error occurred during submission");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="nl-page">
      <ToastContainer position="top-right" autoClose={3000} theme="dark" />

      {/* ── Page Header ── */}
      <div className="nl-header">
        <div className="nl-header-left">
          <span className="nl-eyebrow">LISTING ENGINE V1.0</span>
          <h1 className="nl-title">Create New Entry</h1>
        </div>
        <p className="nl-header-desc">
          All listings are peer-verified. Ensure your descriptors are neutral
          and precise to optimise for algorithmic matching and community trust.
        </p>
      </div>

      <div className="nl-body">
        {/* ── Left: Form Column ── */}
        <form className="nl-form" onSubmit={(e) => handleSubmit(e, "execute")}>

          {/* 01 / PRIMARY INTENT */}
          <section className="nl-section">
            <div className="nl-step-label">
              <span className="nl-step-line" />
              <span className="nl-step-text">01 / PRIMARY INTENT</span>
            </div>

            <div className="nl-intent-grid">
              <button
                type="button"
                className={`nl-intent-card ${intent === "rent-out" ? "selected" : ""}`}
                onClick={() => setIntent("rent-out")}
              >
                <div className="intent-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="7" width="20" height="14" rx="2" />
                    <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
                  </svg>
                </div>
                <p className="intent-title">
                  I have an item to <em>RENT OUT</em>
                </p>
                <p className="intent-sub">
                  Monetise your assets by listing them for verified community use.
                </p>
              </button>

              <button
                type="button"
                className={`nl-intent-card ${intent === "looking" ? "selected" : ""}`}
                onClick={() => setIntent("looking")}
              >
                <div className="intent-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="11" cy="11" r="8" />
                    <line x1="21" y1="21" x2="16.65" y2="16.65" />
                  </svg>
                </div>
                <p className="intent-title">
                  I am <em>LOOKING</em> for an item
                </p>
                <p className="intent-sub">
                  Post a request to the marketplace for specific structural needs.
                </p>
              </button>
            </div>
          </section>

          {/* 02 / IDENTITY & CONTEXT */}
          <section className="nl-section">
            <div className="nl-step-label">
              <span className="nl-step-line" />
              <span className="nl-step-text">02 / IDENTITY &amp; CONTEXT</span>
            </div>

            <div className="nl-field-group">
              <label className="nl-label">ITEM DESIGNATION</label>
              <input
                className="nl-input"
                type="text"
                placeholder="e.g. Leica M11 Rangefinder, Silver Edition"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
            </div>

            <div className="nl-field-group">
              <label className="nl-label">PRECISE DESCRIPTION</label>
              <textarea
                className="nl-textarea"
                rows={5}
                placeholder="Detail the technical specifications and condition..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                required
              />
              <p className="nl-hint">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" width={12} height={12}>
                  <circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" />
                </svg>
                Tip: Use plain-language specifications. This helps our matching engine pair you with relevant peers.
              </p>
            </div>
          </section>

          {/* 03 / STRUCTURAL PARAMETERS */}
          <section className="nl-section">
            <div className="nl-step-label">
              <span className="nl-step-line" />
              <span className="nl-step-text">03 / STRUCTURAL PARAMETERS</span>
            </div>

            {windows.map((win, index) => (
              <div key={win.id} className="nl-params-box" style={{ marginBottom: index !== windows.length - 1 ? '16px' : '0' }}>
                <div className="nl-params-row">
                  <div className="nl-field-group flex-1">
                    <label className="nl-label">TEMPORAL WINDOW {windows.length > 1 ? `#${index + 1}` : ''}</label>
                    <div className="nl-date-row">
                      <input
                        className="nl-input nl-date-input"
                        type="text"
                        placeholder="mm/dd/yyyy"
                        value={win.startDate}
                        min={today}
                        onFocus={(e) => (e.target.type = "date")}
                        onBlur={(e) => {
                          if (!e.target.value) e.target.type = "text";
                        }}
                        onChange={(e) => updateWindow(win.id, "startDate", e.target.value)}
                      />
                      <span className="nl-date-sep">—</span>
                      <input
                        className="nl-input nl-date-input"
                        type="text"
                        placeholder="mm/dd/yyyy"
                        value={win.endDate}
                        min={new Date(Date.now() + 24 * 60 * 60 * 1000)
                          .toISOString()
                          .split("T")[0]}
                        onFocus={(e) => (e.target.type = "date")}
                        onBlur={(e) => {
                          if (!e.target.value) e.target.type = "text";
                        }}
                        onChange={(e) => updateWindow(win.id, "endDate", e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="nl-field-group">
                    <label className="nl-label">DURATION &amp; UNIT</label>
                    <div className="nl-duration-row">
                      <input
                        className="nl-input nl-duration-input"
                        type="number"
                        min="1"
                        value={win.durationValue}
                        onChange={(e) => updateWindow(win.id, "durationValue", e.target.value)}
                        placeholder="Value"
                      />
                      <select
                        className="nl-select"
                        value={win.durationUnit}
                        onChange={(e) => updateWindow(win.id, "durationUnit", e.target.value)}
                      >
                        <option>Hours</option>
                        <option>Days</option>
                        <option>Weeks</option>
                        <option>Months</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div className="nl-field-group">
                  <label className="nl-label">EQUITY PRICING CONFIGURATION</label>
                  <div className="nl-price-row">
                    <span className="nl-price-currency">₹</span>
                    <input
                      className="nl-input nl-price-input"
                      type="number"
                      step="0.01"
                      min="0"
                      value={win.price}
                      onChange={(e) => updateWindow(win.id, "price", e.target.value)}
                    />
                    <span className="nl-price-unit">/ {win.durationUnit.slice(0, -1)}</span>
                    <button
                      type="button"
                      className={`nl-insured-btn ${win.insured ? "active" : ""}`}
                      onClick={() => updateWindow(win.id, "insured", !win.insured)}
                    >
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" width={13} height={13}>
                        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                      </svg>
                      Insured Listing
                    </button>
                    {windows.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeWindow(win.id)}
                        className="nl-remove-window-btn"
                        title="Remove Window"
                        style={{ padding: '0 14px', background: 'transparent', border: 'none', borderLeft: '1px solid #2e3035', color: '#ff6b6b', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'background-color 0.2s' }}
                        onMouseOver={(e) => { e.currentTarget.style.backgroundColor = 'rgba(255, 107, 107, 0.1)' }}
                        onMouseOut={(e) => { e.currentTarget.style.backgroundColor = 'transparent' }}
                      >
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" width={14} height={14}>
                          <line x1="18" y1="6" x2="6" y2="18"></line>
                          <line x1="6" y1="6" x2="18" y2="18"></line>
                        </svg>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}

            <button
              type="button"
              onClick={addWindow}
              style={{
                background: 'transparent',
                border: '1px dashed #2e3035',
                color: '#8e9192',
                padding: '12px',
                fontFamily: 'Inter, sans-serif',
                fontSize: '0.65rem',
                fontWeight: 700,
                letterSpacing: '1px',
                textTransform: 'uppercase',
                cursor: 'pointer',
                marginTop: '4px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                transition: 'all 0.2s'
              }}
              onMouseOver={(e) => { e.currentTarget.style.color = '#fff'; e.currentTarget.style.borderColor = '#fff'; }}
              onMouseOut={(e) => { e.currentTarget.style.color = '#8e9192'; e.currentTarget.style.borderColor = '#2e3035'; }}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" width={12} height={12}>
                <line x1="12" y1="5" x2="12" y2="19" />
                <line x1="5" y1="12" x2="19" y2="12" />
              </svg>
              ADD ANOTHER STRUCTURAL WINDOW
            </button>
          </section>

          {/* 04 / ORIGIN & LOGISTICS */}
          <section className="nl-section">
            <div className="nl-step-label">
              <span className="nl-step-line" />
              <span className="nl-step-text">04 / ORIGIN &amp; LOGISTICS</span>
            </div>

            <div className="nl-field-group">
              <label className="nl-label">ADDRESS</label>
              <div className="nl-select-wrapper">
                <select
                  className="nl-select nl-address-select"
                  value={selectedAddressId}
                  onChange={(e) => setSelectedAddressId(e.target.value)}
                  required
                >
                  {addresses.length === 0 ? (
                    <option value="">No address available. Please add one first.</option>
                  ) : (
                    addresses.map((addr) => (
                      <option key={addr.id} value={addr.id}>
                        {addr.address_label}: {addr.address_line_1}, {addr.city}
                      </option>
                    ))
                  )}
                </select>
                <svg className="nl-select-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </div>
              <button type="button" className="nl-add-address-btn" onClick={() => router.push("/account")}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" width={11} height={11}>
                  <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
                </svg>
                ADD NEW ADDRESS
              </button>
            </div>
          </section>

          {/* ── Footer Bar ── */}
          <div className="nl-form-footer">
            <p className="nl-legal">
              By finalizing, you agree to Equity's Smart Contract terms for peer asset exchange.
            </p>
            <div className="nl-footer-actions">
              <button
                type="button"
                className="nl-btn nl-btn-draft"
                onClick={(e) => handleSubmit(e, "draft")}
              >
                SAVE<br />DRAFT
              </button>
              <button type="submit" className="nl-btn nl-btn-execute" disabled={loading}>
                {loading ? "EXECUTING..." : "EXECUTE LISTING"}
              </button>
            </div>
          </div>
        </form>

        {/* ── Right: Asset Sidebar ── */}
        <aside className="nl-asset-sidebar">
          {/* Asset Visual */}
          <div className="nl-asset-visual-card">
            <div className="nl-asset-label">ASSET VISUAL</div>
            <div
              className="nl-asset-upload-area"
              onClick={() => fileRef.current?.click()}
            >
              {imagePreview ? (
                <img src={imagePreview} alt="Asset" className="nl-asset-preview-img" />
              ) : (
                <div className="nl-asset-upload-inner">
                  <div className="nl-upload-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.2} strokeLinecap="round" strokeLinejoin="round">
                      <rect x="2" y="6" width="20" height="14" rx="2" />
                      <circle cx="12" cy="13" r="4" />
                      <path d="M8 6l1.5-3h5L16 6" />
                    </svg>
                  </div>
                  <span className="nl-upload-text">UPLOAD DOCUMENTATION</span>
                </div>
              )}
              <input
                ref={fileRef}
                type="file"
                accept="image/*"
                style={{ display: "none" }}
                onChange={handleImageUpload}
              />
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
