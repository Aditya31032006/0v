import React, { useState, useEffect, useRef } from "react";

interface HeroProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  onSearchSubmit: (e: React.FormEvent) => void;
}

export default function Hero({
  searchQuery,
  onSearchChange,
  onSearchSubmit,
}: HeroProps) {
  const [isStuck, setIsStuck] = useState(false);
  const sentinelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsStuck(!entry.isIntersecting);
      },
      {
        root: sentinel.closest(".marketplace-content") || null,
        threshold: [0],
      }
    );

    observer.observe(sentinel);
    return () => {
      observer.unobserve(sentinel);
    };
  }, []);

  return (
    <>
      <section className="marketplace-hero" style={{ marginBottom: "24px" }}>
        <h1 className="hero-title">
          Rent Anything,
          <br />
          Borrow Everything.
        </h1>
      </section>

      {/* Sentinel to detect when form reaches the top of the scrollable area */}
      <div ref={sentinelRef} style={{ height: "1px", marginTop: "-1px" }} />

      <form className={`hero-search-form ${isStuck ? "is-stuck" : ""}`} onSubmit={onSearchSubmit}>
        <div className="search-input-box">
          <span className="search-icon-slot">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.8}
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
          </span>
          <input
            type="text"
            placeholder="Try typing: 'I need a heavy-duty drill machine for 2 days'"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
          />
          <button type="submit" className="search-btn">
            Find Items
          </button>
        </div>
      </form>

      <section className="marketplace-hero" style={{ marginTop: "24px" }}>
        <div className="hero-actions">
          <button className="hero-btn">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="12" y1="5" x2="12" y2="19" />
              <line x1="5" y1="12" x2="19" y2="12" />
            </svg>
            <span>Create a Post</span>
          </button>
          <button className="hero-btn">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.8}
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <polyline points="14 2 14 8 20 8" />
              <line x1="16" y1="13" x2="8" y2="13" />
              <line x1="16" y1="17" x2="8" y2="17" />
            </svg>
            <span>Request an Item</span>
          </button>
        </div>
      </section>
    </>
  );
}
