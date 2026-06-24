import React, { useState, useEffect } from 'react';
import '../styles/modals.scss';

export interface UserMetadata {
  name: string;
  email: string;
  securityProtocol: string;
}

interface MetadataModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: UserMetadata) => void;
  initialData: UserMetadata;
}

export default function MetadataModal({ isOpen, onClose, onSubmit, initialData }: MetadataModalProps) {
  const [formData, setFormData] = useState<UserMetadata>({
    name: '',
    email: '',
    securityProtocol: 'Two-Factor Auth'
  });

  useEffect(() => {
    if (initialData) {
      setFormData(initialData);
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
      <div className="modal-content sm" onClick={e => e.stopPropagation()}>
        
        <button className="modal-close-btn" onClick={onClose}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </button>

        <div className="modal-header">
          <h2>EDIT METADATA</h2>
          <p>Update your core identity parameters.</p>
        </div>
        
        <form className="modal-form" onSubmit={handleSubmit}>
          
          <div className="form-group">
            <label>Identified As</label>
            <input type="text" name="name" value={formData.name} onChange={handleChange} required />
          </div>
          
          <div className="form-group">
            <label>Digital Contact (Email)</label>
            <input type="email" name="email" value={formData.email} onChange={handleChange} required />
          </div>
          
          {/* <div className="form-group">
            <label>Security Protocol</label>
            <select name="securityProtocol" value={formData.securityProtocol} onChange={handleChange}>
              <option value="Two-Factor Auth">Two-Factor Auth</option>
              <option value="Standard Password">Standard Password</option>
              <option value="Hardware Key">Hardware Key</option>
            </select>
          </div> */}

          <div className="form-actions">
            <button type="button" className="btn-cancel" onClick={onClose}>CANCEL</button>
            <button type="submit" className="btn-submit">UPDATE</button>
          </div>
        </form>
      </div>
    </div>
  );
}
