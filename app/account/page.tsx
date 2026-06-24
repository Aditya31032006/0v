"use client";

import React, { useState, useEffect } from "react";
import "../../styles/account.scss";
import AddressModal, { AddressData } from "../../components/AddressModal";
import MetadataModal, { UserMetadata } from "../../components/MetadataModal";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function AccountPage() {
    const [metadata, setMetadata] = useState<UserMetadata>({
        name: "Loading...",
        email: "loading...",
        securityProtocol: "Two-Factor Auth"
    });
    const [isMetadataModalOpen, setIsMetadataModalOpen] = useState(false);

    const [addresses, setAddresses] = useState<AddressData[]>([]);

    const [isAddressModalOpen, setIsAddressModalOpen] = useState(false);
    const [addressToEdit, setAddressToEdit] = useState<AddressData | null>(null);

    // 2FA state variables
    const [isVerified, setIsVerified] = useState(false);
    const [isVerifying, setIsVerifying] = useState(false);
    const [verificationOtp, setVerificationOtp] = useState("");
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        fetchProfile();
        fetchAddresses();
    }, []);

    const fetchProfile = async () => {
        try {
            const res = await fetch("/api/user/profile");
            const data = await res.json();
            if (res.ok && data.success) {
                setMetadata({
                    name: data.user.username,
                    email: data.user.email,
                    securityProtocol: data.user.is_verified ? "Two-Factor Auth (VERIFIED)" : "Two-Factor Auth (UNVERIFIED)"
                });
                setIsVerified(data.user.is_verified);
            }
        } catch (error) {
            console.error("Fetch profile error:", error);
        }
    };

    const fetchAddresses = async () => {
        try {
            const res = await fetch("/api/user/address");
            const data = await res.json();
            if (res.ok && data.addresses) {
                setAddresses(data.addresses);
            }
        } catch (error) {
            console.error("Fetch addresses error:", error);
        }
    };

    const handleMetadataSubmit = async (data: UserMetadata) => {
        try {
            const res = await fetch("/api/user/profile", {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(data),
            });
            const result = await res.json();
            if (res.ok && result.success) {
                toast.success("Profile updated successfully!");
                fetchProfile();
            } else {
                toast.error(result.message || "Failed to update profile");
            }
        } catch (error) {
            toast.error("Failed to update profile");
        }
    };

    const handleAddressSubmit = async (data: AddressData) => {
        try {
            if (data.id) {
                // Update
                const res = await fetch(`/api/user/address/${data.id}`, {
                    method: "PUT",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(data),
                });
                if (res.ok) {
                    toast.success("Address updated successfully");
                    fetchAddresses();
                } else {
                    const err = await res.json();
                    toast.error(err.message || "Failed to update address");
                }
            } else {
                // Create
                const res = await fetch("/api/user/address", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(data),
                });
                if (res.ok) {
                    toast.success("Address added successfully");
                    fetchAddresses();
                } else {
                    const err = await res.json();
                    toast.error(err.message || "Failed to add address");
                }
            }
        } catch (error) {
            toast.error("Failed to save address");
        }
    };

    const handleDeleteAddress = async (e: React.MouseEvent, id: string) => {
        e.stopPropagation();
        try {
            const res = await fetch(`/api/user/address/${id}`, {
                method: "DELETE",
            });
            if (res.ok) {
                toast.success("Address deleted successfully");
                fetchAddresses();
            } else {
                const err = await res.json();
                toast.error(err.message || "Failed to delete address");
            }
        } catch (error) {
            toast.error("Failed to delete address");
        }
    };

    const handleSetDefaultAddress = async (id: string) => {
        const address = addresses.find(addr => addr.id === id);
        if (address && address.is_default) {
            return;
        }

        try {
            const res = await fetch(`/api/user/address/${id}/default`, {
                method: "PUT",
            });
            if (res.ok) {
                toast.success("Default address updated");
                fetchAddresses();
            } else {
                const err = await res.json();
                toast.error(err.message || "Failed to set default address");
            }
        } catch (error) {
            toast.error("Failed to update default address");
        }
    };

    const handleTriggerVerification = async () => {
        try {
            setLoading(true);
            const res = await fetch("/api/user/verify-email", {
                method: "POST"
            });
            const data = await res.json();
            if (res.ok && data.success) {
                toast.success("Verification code sent to your email!");
                setIsVerifying(true);
            } else {
                toast.error(data.message || "Failed to send verification code");
            }
        } catch (error) {
            toast.error("Error initiating email verification");
        } finally {
            setLoading(false);
        }
    };

    const handleConfirmVerification = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            setLoading(true);
            const res = await fetch("/api/user/verify-email/confirm", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ code: verificationOtp }),
            });
            const data = await res.json();
            if (res.ok && data.success) {
                toast.success("Email verified successfully! 2FA Activated.");
                setIsVerifying(false);
                setVerificationOtp("");
                fetchProfile();
            } else {
                toast.error(data.message || "Invalid or expired verification code");
            }
        } catch (error) {
            toast.error("Error verifying email");
        } finally {
            setLoading(false);
        }
    };

    const openAddAddress = () => {
        setAddressToEdit(null);
        setIsAddressModalOpen(true);
    };

    const openEditAddress = (e: React.MouseEvent, address: AddressData) => {
        e.stopPropagation();
        setAddressToEdit(address);
        setIsAddressModalOpen(true);
    };

    return (
        <div className="account-page">
            <ToastContainer position="top-right" autoClose={3000} theme="dark" />

            {/* ── Page Header ── */}
            <div className="account-header">
                <h1 className="account-title">ACCOUNT</h1>
                <div className="account-eyebrow">SYSTEM / PROFILE / SETTINGS</div>
            </div>

            <div className="account-body">
                {/* ── Left Sidebar (Profile) ── */}
                <aside className="account-sidebar">
                    <div className="profile-card">
                        <div className="profile-header-row">
                            <div className="profile-avatar">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                                    <circle cx="12" cy="7" r="4" />
                                </svg>
                            </div>
                        </div>

                        <div className="profile-info-group">
                            <span className="info-label">IDENTIFIED AS</span>
                            <h2 className="info-value">{metadata.name}</h2>
                        </div>

                        <div className="profile-info-group">
                            <span className="info-label">DIGITAL CONTACT</span>
                            <p className="info-value-sans">{metadata.email}</p>
                        </div>

                        <div className="profile-info-group">
                            <span className="info-label">SECURITY PROTOCOL</span>
                            <div className="info-value-row">
                                <p className="info-value-sans">{metadata.securityProtocol}</p>
                                <div className="status-icon" style={{ color: isVerified ? "#2ecc71" : "#ff6b6b" }}>
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
                                        {isVerified ? (
                                            <>
                                                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                                                <polyline points="22 4 12 14.01 9 11.01" />
                                            </>
                                        ) : (
                                            <>
                                                <circle cx="12" cy="12" r="10" />
                                                <line x1="12" y1="8" x2="12" y2="12" />
                                                <line x1="12" y1="16" x2="12.01" y2="16" />
                                            </>
                                        )}
                                    </svg>
                                </div>
                            </div>
                        </div>

                        {!isVerified && (
                            <button 
                                className="edit-metadata-btn" 
                                style={{ marginBottom: '10px', backgroundColor: '#ffd43b', color: '#000', fontWeight: 'bold' }} 
                                onClick={handleTriggerVerification} 
                                disabled={loading}
                            >
                                {loading ? "SENDING CODE..." : "ACTIVATE 2FA"}
                            </button>
                        )}
                        <button className="edit-metadata-btn" onClick={() => setIsMetadataModalOpen(true)}>EDIT METADATA</button>
                    </div>

                    <div className="provenance-card">
                        <div className="prov-icon">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
                                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                                <path d="M9 12l2 2 4-4" />
                            </svg>
                        </div>
                        <div className="prov-text">
                            <strong>PROVENANCE VERIFIED</strong>
                            <p>Your identity has been cross-referenced with global structural registries for peak transactional integrity.</p>
                        </div>
                    </div>
                </aside>

                {/* ── Right Main Area ── */}
                <main className="account-main">
                    {/* Addresses Section */}
                    <section className="addresses-section">
                        <div className="addresses-header">
                            <h2>SAVED ADDRESSES</h2>
                        </div>

                        <div className="addresses-grid">
                            {addresses.map((addr) => (
                                <div className="address-card" key={addr.id} onClick={() => handleSetDefaultAddress(addr.id!)}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
                                        <div className="address-label" style={{ marginBottom: 0 }}>{addr.address_label}</div>
                                        <div style={{ display: 'flex', gap: '12px' }}>
                                            <button onClick={(e) => openEditAddress(e, addr)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#8e9192', fontFamily: 'Inter, sans-serif', fontSize: '0.55rem', fontWeight: 700, letterSpacing: '1px', textTransform: 'uppercase' }}>EDIT</button>
                                            <button onClick={(e) => handleDeleteAddress(e, addr.id!)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#ff6b6b', fontFamily: 'Inter, sans-serif', fontSize: '0.55rem', fontWeight: 700, letterSpacing: '1px', textTransform: 'uppercase' }}>DELETE</button>
                                        </div>
                                    </div>
                                    <div className="address-lines">
                                        <p>{addr.address_line_1}</p>
                                        {addr.address_line_2 && <p>{addr.address_line_2}</p>}
                                        <p>{addr.city}, {addr.state}</p>
                                        <p>{addr.pincode}, {addr.country}</p>
                                    </div>
                                    <div className="address-action">
                                        <div className={`checkbox ${addr.is_default ? "checked" : ""}`} />
                                        {addr.is_default ? "DEFAULT SHIPPING" : "SET AS DEFAULT"}
                                    </div>
                                </div>
                            ))}

                            {/* Add New Module */}
                            <div className="add-module-card" onClick={openAddAddress}>
                                <div className="module-icon">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
                                        <circle cx="12" cy="12" r="10" />
                                        <line x1="12" y1="8" x2="12" y2="16" />
                                        <line x1="8" y1="12" x2="16" y2="12" />
                                    </svg>
                                </div>
                                <span>ADD NEW MODULE</span>
                            </div>
                        </div>
                    </section>

                    {/* Info Cards Section */}
                    <section className="info-cards-grid">
                        <div className="info-card">
                            <h3 className="info-card-title">ENCRYPTED DATA</h3>
                            <p className="info-card-desc">
                                All address data is salted and hashed using AES-256 standards before entering the Equity registry.
                            </p>
                        </div>
                        <div className="info-card">
                            <h3 className="info-card-title">GLOBAL SYNC</h3>
                            <p className="info-card-desc">
                                Changes to primary addresses will automatically update active smart contracts across the marketplace.
                            </p>
                        </div>
                        <div className="info-card">
                            <h3 className="info-card-title">TRUST PROTOCOL</h3>
                            <p className="info-card-desc">
                                Third-party couriers only receive decrypted fragments required for physical delivery fulfilment.
                            </p>
                        </div>
                    </section>
                </main>
            </div>

            <MetadataModal
                isOpen={isMetadataModalOpen}
                onClose={() => setIsMetadataModalOpen(false)}
                initialData={metadata}
                onSubmit={handleMetadataSubmit}
            />

            <AddressModal
                isOpen={isAddressModalOpen}
                onClose={() => setIsAddressModalOpen(false)}
                initialData={addressToEdit!}
                onSubmit={handleAddressSubmit}
            />

            {/* ── 2FA Verification Confirmation Modal ── */}
            {isVerifying && (
                <div className="modal-overlay" onClick={() => setIsVerifying(false)}>
                    <div className="modal-content sm" onClick={e => e.stopPropagation()}>
                        <button className="modal-close-btn" onClick={() => setIsVerifying(false)}>
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                                <line x1="18" y1="6" x2="6" y2="18"></line>
                                <line x1="6" y1="6" x2="18" y2="18"></line>
                            </svg>
                        </button>

                        <div className="modal-header">
                            <h2>ACTIVATE 2-FACTOR AUTH</h2>
                            <p style={{ color: '#8e9192', fontSize: '0.8rem', marginTop: '4px' }}>
                                A security verification code has been dispatched to <strong>{metadata.email}</strong>.
                            </p>
                        </div>

                        <form className="modal-form" onSubmit={handleConfirmVerification}>
                            <div className="form-group" style={{ marginTop: '20px' }}>
                                <label style={{ display: 'block', textAlign: 'center', marginBottom: '8px', fontSize: '0.65rem', fontWeight: 700, letterSpacing: '1px', textTransform: 'uppercase', color: '#8e9192' }}>
                                    Verification Code
                                </label>
                                <input
                                    type="text"
                                    placeholder="ENTER 6-DIGIT CODE"
                                    value={verificationOtp}
                                    onChange={e => setVerificationOtp(e.target.value)}
                                    required
                                    autoFocus
                                    maxLength={6}
                                    style={{
                                        textAlign: 'center',
                                        letterSpacing: '6px',
                                        fontSize: '1.4rem',
                                        fontWeight: 'bold',
                                        background: '#0d1012',
                                        border: '1px solid #1f272a',
                                        color: '#ffffff',
                                        borderRadius: '4px',
                                        padding: '12px',
                                        width: '100%',
                                        boxSizing: 'border-box'
                                    }}
                                />
                            </div>

                            <div className="form-actions" style={{ display: 'flex', gap: '12px', marginTop: '24px' }}>
                                <button type="button" className="btn-cancel" onClick={() => setIsVerifying(false)} style={{ flex: 1 }}>
                                    CANCEL
                                </button>
                                <button type="submit" className="btn-submit" disabled={loading} style={{ flex: 1, backgroundColor: '#ffd43b', color: '#000', fontWeight: 'bold' }}>
                                    {loading ? "VERIFYING..." : "ACTIVATE"}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
