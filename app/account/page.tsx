"use client";

import React, { useState } from "react";
import "../../styles/account.scss";
import AddressModal, { AddressData } from "../../components/AddressModal";
import MetadataModal, { UserMetadata } from "../../components/MetadataModal";

export default function AccountPage() {
    const [metadata, setMetadata] = useState<UserMetadata>({
        name: "Julian Vane",
        email: "j.vane@equity.p2p",
        securityProtocol: "Two-Factor Auth"
    });
    const [isMetadataModalOpen, setIsMetadataModalOpen] = useState(false);

    const [addresses, setAddresses] = useState<AddressData[]>([
        {
            id: "1",
            address_label: "PRIMARY RESIDENCE",
            address_line_1: "2140 Brutalist Way, Penthouse B",
            address_line_2: "East District",
            city: "London",
            state: "E1 6AN",
            country: "United Kingdom",
            pincode: "10001",
            is_default: true
        },
        {
            id: "2",
            address_label: "DESIGN STUDIO",
            address_line_1: "88 Monolith Plaza, Suite 400",
            address_line_2: "Arts Quarter",
            city: "Berlin",
            state: "10115",
            country: "Germany",
            pincode: "10115",
            is_default: false
        },
        {
            id: "3",
            address_label: "WINTER ARCHIVE",
            address_line_1: "Lodge 12, Snowmass Peaks",
            address_line_2: "Alpine Reach",
            city: "Zurich",
            state: "8001",
            country: "Switzerland",
            pincode: "8001",
            is_default: false
        }
    ]);

    const [isAddressModalOpen, setIsAddressModalOpen] = useState(false);
    const [addressToEdit, setAddressToEdit] = useState<AddressData | null>(null);

    const handleMetadataSubmit = (data: UserMetadata) => {
        setMetadata(data);
    };

    const handleAddressSubmit = (data: AddressData) => {
        if (data.id) {
            setAddresses(addresses.map(a => a.id === data.id ? data : a));
        } else {
            setAddresses([...addresses, { ...data, id: Date.now().toString(), is_default: addresses.length === 0 }]);
        }
    };

    const handleDeleteAddress = (e: React.MouseEvent, id: string) => {
        e.stopPropagation(); // This prevents the click from reaching parent elements
        setAddresses(addresses.filter(a => a.id !== id));
    };

    const handleSetDefaultAddress = (id: string) => {
        setAddresses(addresses.map(a => ({ ...a, is_default: a.id === id })));
    };

    const openAddAddress = () => {
        setAddressToEdit(null);
        setIsAddressModalOpen(true);
    };

    const openEditAddress = (e: React.MouseEvent, address: AddressData) => {
        e.stopPropagation(); // This prevents the click from reaching parent elements
        setAddressToEdit(address);
        setIsAddressModalOpen(true);
    };

    return (
        <div className="account-page">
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
                                {/* Placeholder for actual image */}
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
                                <div className="status-icon">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                                        <polyline points="22 4 12 14.01 9 11.01" />
                                    </svg>
                                </div>
                            </div>
                        </div>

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
                            {/* <button className="add-new-btn" onClick={openAddAddress}>
                <span>+</span> ADD NEW
              </button> */}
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
                                    <div
                                        className="address-action"
                                    >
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
        </div>
    );
}
