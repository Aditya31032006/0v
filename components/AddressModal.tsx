import React, { useState, useEffect } from 'react';
import '../styles/modals.scss';

export interface AddressData {
  id?: string;
  address_label: string;
  address_line_1: string;
  address_line_2?: string;
  city: string;
  state: string;
  country: string;
  pincode: string;
  is_default?: boolean;
}

interface AddressModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (address: AddressData) => void;
  initialData?: AddressData | null;
}

export default function AddressModal({ isOpen, onClose, onSubmit, initialData }: AddressModalProps) {
  const [formData, setFormData] = useState<AddressData>({
    address_label: 'Home',
    address_line_1: '',
    address_line_2: '',
    city: '',
    state: '',
    country: '',
    pincode: ''
  });

  useEffect(() => {
    if (initialData) {
      setFormData(initialData);
    } else {
      setFormData({
        address_label: 'Home',
        address_line_1: '',
        address_line_2: '',
        city: '',
        state: '',
        country: '',
        pincode: ''
      });
    }
  }, [initialData, isOpen]);

  if (!isOpen) return null;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content md" onClick={e => e.stopPropagation()}>
        
        <button className="modal-close-btn" onClick={onClose}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </button>

        <div className="modal-header">
          <h2>{initialData ? 'EDIT MODULE' : 'ADD NEW MODULE'}</h2>
          <p>Define address parameters for structural delivery.</p>
        </div>
        
        <form className="modal-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Address Label</label>
            <input type="text" name="address_label" value={formData.address_label} onChange={handleChange} required placeholder="e.g. Home, Studio" />
          </div>
          
          <div className="form-group">
            <label>Address Line 1</label>
            <input type="text" name="address_line_1" value={formData.address_line_1} onChange={handleChange} required />
          </div>
          
          <div className="form-group">
            <label>Address Line 2 (Optional)</label>
            <input type="text" name="address_line_2" value={formData.address_line_2 || ''} onChange={handleChange} />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>City</label>
              <input type="text" name="city" value={formData.city} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>State</label>
              <input type="text" name="state" value={formData.state} onChange={handleChange} required />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Country</label>
              <input type="text" name="country" value={formData.country} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>Pincode</label>
              <input type="text" name="pincode" value={formData.pincode} onChange={handleChange} required />
            </div>
          </div>

          <div className="form-actions">
            <button type="button" className="btn-cancel" onClick={onClose}>CANCEL</button>
            <button type="submit" className="btn-submit">SAVE ADDRESS</button>
          </div>
        </form>
      </div>
    </div>
  );
}
