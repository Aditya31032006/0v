import React, { useState } from 'react';

interface AddressModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (address: any) => void;
}

export default function AddressModal({ isOpen, onClose, onSubmit }: AddressModalProps) {
  const [formData, setFormData] = useState({
    address_label: 'Home',
    address_line_1: '',
    address_line_2: '',
    city: '',
    state: '',
    country: '',
    pincode: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
    onClose();
  };

  return (
    <div className={`modal-overlay ${isOpen ? 'open' : ''}`} onClick={onClose}>
      <div className="address-modal" onClick={e => e.stopPropagation()}>
        {/* Close X button */}
        <button
          onClick={onClose}
          style={{ position: 'absolute', top: '16px', right: '16px', background: 'none', border: 'none', cursor: 'pointer', color: '#7a7f9a', fontSize: '1.4rem', lineHeight: 1 }}
          title="Close"
        >×</button>

        <h2>Add Delivery Address</h2>
        <p>Please enter an address to continue exploring the dashboard.</p>
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Address Label</label>
            <input type="text" name="address_label" value={formData.address_label} onChange={handleChange} required placeholder="e.g. Home, Work" />
          </div>
          
          <div className="form-group">
            <label>Address Line 1</label>
            <input type="text" name="address_line_1" value={formData.address_line_1} onChange={handleChange} required />
          </div>
          
          <div className="form-group">
            <label>Address Line 2</label>
            <input type="text" name="address_line_2" value={formData.address_line_2} onChange={handleChange} />
          </div>

          <div className="form-group">
            <label>City</label>
            <input type="text" name="city" value={formData.city} onChange={handleChange} required />
          </div>

          <div className="form-group">
            <label>State</label>
            <input type="text" name="state" value={formData.state} onChange={handleChange} required />
          </div>

          <div className="form-group">
            <label>Country</label>
            <input type="text" name="country" value={formData.country} onChange={handleChange} required />
          </div>

          <div className="form-group">
            <label>Pincode</label>
            <input type="text" name="pincode" value={formData.pincode} onChange={handleChange} required />
          </div>

          <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
            <button type="button" onClick={onClose} className="submit-btn" style={{ background: '#c8cad4', flex: 1, color: '#3a3d52' }}>Cancel</button>
            <button type="submit" className="submit-btn" style={{ flex: 1 }}>Save Address</button>
          </div>
        </form>
      </div>
    </div>
  );
}
