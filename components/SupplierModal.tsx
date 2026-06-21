import React, { useState } from 'react';

interface SupplierModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (productData: any) => void;
}

export default function SupplierModal({ isOpen, onClose, onSubmit }: SupplierModalProps) {
  const [formData, setFormData] = useState({
    product_name: '',
    product_description: '',
    start_date: new Date().toISOString().split('T')[0],
    duration_value: 1,
    duration_unit: 'day',
    price_per_unit: 0,
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      ...formData,
      duration_value: parseInt(formData.duration_value.toString()),
      price_per_unit: parseFloat(formData.price_per_unit.toString()),
    });
    onClose();
  };

  return (
    <div className={`modal-overlay ${isOpen ? 'open' : ''}`} onClick={onClose}>
      <div className="address-modal" onClick={e => e.stopPropagation()} style={{ maxWidth: '500px', transform: isOpen ? 'translateX(0)' : 'translateX(100%)', right: 0, left: 'auto', borderRight: 'none', borderLeft: '1px solid rgba(200, 202, 212, 0.3)' }}>
        {/* Close X */}
        <button
          onClick={onClose}
          style={{ position: 'absolute', top: '16px', right: '16px', background: 'none', border: 'none', cursor: 'pointer', color: '#7a7f9a', fontSize: '1.4rem', lineHeight: 1 }}
          title="Close"
        >×</button>
        <h2>Add Supplier Product</h2>
        <p>List a new item for rent in the marketplace.</p>
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Product Name</label>
            <input type="text" name="product_name" value={formData.product_name} onChange={handleChange} required />
          </div>
          
          <div className="form-group">
            <label>Description</label>
            <textarea name="product_description" value={formData.product_description} onChange={handleChange} rows={3} style={{ width: '100%', padding: '12px', borderRadius: '10px', border: 'none', outline: 'none', resize: 'vertical', background: '#e8eaf0', boxShadow: 'inset 5px 5px 12px #c8cad4, inset -5px -5px 12px #ffffff', fontFamily: 'inherit', color: '#3a3d52' }} required />
          </div>
          
          <div className="form-group">
            <label>Available From</label>
            <input type="date" name="start_date" value={formData.start_date} onChange={handleChange} required />
          </div>

          <div style={{ display: 'flex', gap: '10px' }}>
            <div className="form-group" style={{ flex: 1 }}>
              <label>Duration</label>
              <input type="number" name="duration_value" value={formData.duration_value} onChange={handleChange} min="1" required />
            </div>
            <div className="form-group" style={{ flex: 1 }}>
              <label>Unit</label>
              <select name="duration_unit" value={formData.duration_unit} onChange={handleChange} style={{ width: '100%', padding: '12px', borderRadius: '10px', border: 'none', outline: 'none', background: '#e8eaf0', boxShadow: 'inset 5px 5px 12px #c8cad4, inset -5px -5px 12px #ffffff', color: '#3a3d52' }} required>
                <option value="hour">Hour</option>
                <option value="day">Day</option>
                <option value="week">Week</option>
                <option value="month">Month</option>
                <option value="year">Year</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label>Price per {formData.duration_unit}</label>
            <input type="number" step="0.01" name="price_per_unit" value={formData.price_per_unit} onChange={handleChange} min="0" required />
          </div>

          <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
            <button type="button" onClick={onClose} className="submit-btn" style={{ background: '#c8cad4', flex: 1, color: '#3a3d52' }}>Cancel</button>
            <button type="submit" className="submit-btn" style={{ flex: 1 }}>List Product</button>
          </div>
        </form>
      </div>
    </div>
  );
}
