"use client";

import React, { useState } from "react";
import "../../styles/history.scss";

type TabType = "borrowing" | "sales";

export default function HistoryPage() {
  const [activeTab, setActiveTab] = useState<TabType>("borrowing");

  const borrowingData = [
    {
      id: "b1",
      title: "LEICA M11",
      image: "https://images.unsplash.com/photo-1617005082833-1eb58ea3ce8f?auto=format&fit=crop&q=80&w=600&h=600",
      price: "$450.00",
      duration: "5 Days",
      completed: "Oct 12, 2023",
      owner: "Julian V.",
      logistics: "742 Evergreen Terr. NW"
    },
    {
      id: "b2",
      title: "AIRPODS MAX SILVER",
      image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&q=80&w=600&h=600",
      price: "$120.00",
      duration: "3 Days",
      completed: "Sep 28, 2023",
      owner: "Studio Alpha",
      logistics: "1200 Industrial Way"
    },
    {
      id: "b3",
      title: "SPECIALIZED E-BIKE",
      image: "https://images.unsplash.com/photo-1532298229144-0ec0c57515c7?auto=format&fit=crop&q=80&w=600&h=600",
      price: "$890.00",
      duration: "7 Days",
      completed: "Aug 15, 2023",
      owner: "Peak Rentals",
      logistics: "Hub 04 - Terminal 2"
    }
  ];

  const salesData = [
    {
      id: "s1",
      title: "RED KOMODO 6K",
      image: "https://images.unsplash.com/photo-1589883661923-6476cb0ae9f1?auto=format&fit=crop&q=80&w=600&h=600",
      price: "$1,200.00",
      duration: "4 Days",
      completed: "Nov 02, 2023",
      owner: "Your Account",
      logistics: "Shipped via DHL Secure"
    },
    {
      id: "s2",
      title: "DJI RONIN 4D",
      image: "https://images.unsplash.com/photo-1636224164166-51e4ec9ce412?auto=format&fit=crop&q=80&w=600&h=600",
      price: "$650.00",
      duration: "2 Days",
      completed: "Oct 18, 2023",
      owner: "Your Account",
      logistics: "Local Pickup (Studio B)"
    }
  ];

  const data = activeTab === "borrowing" ? borrowingData : salesData;

  return (
    <div className="history-page">
      <header className="history-header">
        <div className="header-titles">
          <span className="history-eyebrow">ARCHIVE & PROVENANCE</span>
          <h1 className="history-title">TRANSACTION LEDGER</h1>
        </div>
        
        <div className="history-tabs">
          <button 
            className={activeTab === "borrowing" ? "active" : ""} 
            onClick={() => setActiveTab("borrowing")}
          >
            PAST BORROWING
          </button>
          <button 
            className={activeTab === "sales" ? "active" : ""} 
            onClick={() => setActiveTab("sales")}
          >
            PAST RENTAL SALES
          </button>
        </div>
      </header>

      <div className="section-toolbar">
        <h2 className="section-title">
           {activeTab === "borrowing" ? "Inbound Assets" : "Outbound Assets"}
        </h2>
        <span className="record-count">{data.length} RECORDS FOUND</span>
      </div>

      <div className="history-grid">
        {data.map(item => (
          <div key={item.id} className="history-card">
            <div className="card-media">
              <span className="status-badge">COMPLETED</span>
              <img src={item.image} alt={item.title} />
            </div>
            
            <div className="card-body">
              <div className="card-header-row">
                <h3>{item.title}</h3>
                <span className="price">{item.price}</span>
              </div>
              
              <div className="card-stats-row">
                <div className="stat-col">
                  <span className="stat-label">DURATION</span>
                  <span className="stat-value">{item.duration}</span>
                </div>
                <div className="stat-col" style={{ alignItems: "flex-end", textAlign: "right" }}>
                  <span className="stat-label">COMPLETED</span>
                  <span className="stat-value">{item.completed}</span>
                </div>
              </div>
              
              <div className="card-meta">
                <p>Owner: <strong>{item.owner}</strong></p>
                <p>Logistics: <strong>{item.logistics}</strong></p>
              </div>

              <button className="download-btn">DOWNLOAD RECEIPT</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
