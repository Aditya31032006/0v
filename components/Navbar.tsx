import React, { useState, useEffect, useRef } from 'react';
import useAuth from '../hooks/useAuth';

export default function Navbar({ onAddAddressClick, onSupplierClick }: { onAddAddressClick?: () => void, onSupplierClick?: () => void }) {
  const { LogoutUser } = useAuth();
  const [addresses, setAddresses] = useState<any[]>([]);
  const [isAddressDropdownOpen, setIsAddressDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const fetchAddresses = async () => {
    try {
      const res = await fetch('/api/user/address');
      if (res.ok) {
        const data = await res.json();
        setAddresses(data.addresses || []);
      }
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchAddresses();
  }, []);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsAddressDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSetDefault = async (id: string) => {
    try {
      await fetch(`/api/user/address/${id}/default`, { method: 'PUT' });
      await fetchAddresses(); // refresh list
      setIsAddressDropdownOpen(false);
    } catch (err) {
      console.error(err);
    }
  };

  const defaultAddress = addresses.find(a => a.is_default) || addresses[0];

  return (
    <nav className="navbar">
      <div className="nav-left">
        <button onClick={() => LogoutUser && LogoutUser()} className="logout-btn" title="Logout">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
            <polyline points="16 17 21 12 16 7"></polyline>
            <line x1="21" y1="12" x2="9" y2="12"></line>
          </svg>
        </button>
        
        {/* Address Dropdown */}
        <div style={{ position: 'relative' }} ref={dropdownRef}>
          <button 
            className="supplier-btn" 
            onClick={() => setIsAddressDropdownOpen(prev => !prev)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              padding: '10px 16px',
              boxShadow: isAddressDropdownOpen
                ? 'inset 5px 5px 12px #c8cad4, inset -5px -5px 12px #ffffff'
                : undefined,
            }}
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
              <circle cx="12" cy="10" r="3"></circle>
            </svg>
            <span style={{ fontWeight: 600 }}>
              {defaultAddress ? defaultAddress.address_label : 'Add Address'}
            </span>
            <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
              style={{ transform: isAddressDropdownOpen ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.2s' }}>
              <polyline points="6 9 12 15 18 9"></polyline>
            </svg>
          </button>

          {isAddressDropdownOpen && (
            <div className="address-dropdown">
              <div className="dropdown-header">
                Your Addresses
              </div>
              {addresses.length === 0 && (
                <div className="dropdown-item" style={{ cursor: 'default', color: '#7a7f9a', fontSize: '0.85rem' }}>
                  No addresses saved yet.
                </div>
              )}
              {addresses.map(addr => (
                <div
                  key={addr.id}
                  className={`dropdown-item ${addr.is_default ? 'active' : ''}`}
                  onClick={() => handleSetDefault(addr.id)}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <strong>{addr.address_label}</strong>
                    {addr.is_default && <span className="badge">Default</span>}
                  </div>
                  <p>{addr.address_line_1}, {addr.city}</p>
                </div>
              ))}
              <div
                className="dropdown-footer"
                onClick={() => { setIsAddressDropdownOpen(false); onAddAddressClick && onAddAddressClick(); }}
              >
                + Add New Address
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="nav-center">
        <div className="search-wrapper">
          <svg className="search-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8"></circle>
            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
          </svg>
          <input type="text" placeholder="Search products..." />
        </div>
      </div>

      <div className="nav-right">
        <button className="supplier-btn" onClick={onSupplierClick}>
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: '6px' }}>
            <line x1="12" y1="5" x2="12" y2="19"></line>
            <line x1="5" y1="12" x2="19" y2="12"></line>
          </svg>
          Supplier
        </button>
        <button className="account-logo" title="Account">
          <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
            <circle cx="12" cy="7" r="4"></circle>
          </svg>
        </button>
      </div>
    </nav>
  );
}
