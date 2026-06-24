"use client";

import React, { useState, useEffect } from 'react';
import useAuth from '../../hooks/useAuth';
// import AddressModal from '../../components/AddressModal';
import SupplierModal from '../../components/SupplierModal';
import '../../styles/dashboard.scss';

export default function Dashboard() {
  const [isSupplierModalOpen, setIsSupplierModalOpen] = useState(false);
  const [products, setProducts] = useState<any[]>([]);
  const { LogoutUser } = useAuth();

  const fetchProducts = async () => {
    try {
      const res = await fetch("/api/bookings");
      if (res.ok) {
        const data = await res.json();
        setProducts(data.bookings || []);
      }
    } catch (err) {
      console.error("Failed to fetch products", err);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleSupplierSubmit = async (productData: any) => {
    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(productData),
      });
      if (res.ok) {
        setIsSupplierModalOpen(false);
        fetchProducts(); // Refresh product list
      } else {
        console.error("Failed to save product");
      }
    } catch (err) {
      console.error("Error submitting product", err);
    }
  };

  return (
    <>
      {/* Explore Title */}
      <h1 className="section-title" style={{ marginTop: '24px' }}>
        Explore <span className="highlight" style={{ color: '#fff' }}>Available Products</span> <span className="highlight" style={{ color: '#fff' }}>—</span>
      </h1>
      
      {/* Category Grid */}
      <div className="category-grid">
        {products.length === 0 && (
          <p style={{ color: '#7a7f9a', gridColumn: '1 / -1' }}>No products available yet. Click "Supplier" to add one!</p>
        )}
        {products.map((product, idx) => (
          <div key={idx} className={`category-card ${idx === 0 ? 'highlighted' : ''}`} style={{ backgroundColor: '#141313', border: '1px solid #2e3035' }}>
            <div className="icon-placeholder" style={{ backgroundColor: 'rgba(255, 255, 255, 0.02)', border: '1px solid #2e3035' }}>
              <span style={{ fontSize: '2rem' }}>📦</span>
            </div>
            <span style={{ fontSize: '1.1rem', fontWeight: 700, color: '#fff' }}>{product.product_name}</span>
            <span style={{ fontSize: '0.8rem', color: '#8e9192', margin: '6px 0', textAlign: 'center' }}>
              {product.product_description}
            </span>
            <span style={{ color: '#fff', fontWeight: 600 }}>
              ${product.price_per_unit} / {product.price_unit || product.duration_unit}
            </span>
          </div>
        ))}
      </div>

      {/* <AddressModal 
        isOpen={isAddressModalOpen} 
        onClose={() => setIsAddressModalOpen(false)} 
        onSubmit={handleAddressSubmit} 
      /> */}

      <SupplierModal
        isOpen={isSupplierModalOpen}
        onClose={() => setIsSupplierModalOpen(false)}
        onSubmit={handleSupplierSubmit}
      />
    </>
  );
}
