import React from "react";
import Link from "next/link";
import { MarketplaceItem } from "../../lib/domain/marketplace";

interface ItemCardProps {
  variant: "featured" | "small" | "regular" | "cta";
  item?: MarketplaceItem;
  ctaTitle?: string;
  ctaButtonText?: string;
  onCtaClick?: () => void;
}

export default function ItemCard({
  variant,
  item,
  ctaTitle = "Discover More",
  ctaButtonText = "Browse All Items",
  onCtaClick,
}: ItemCardProps) {
  // Render CTA Card Variant
  if (variant === "cta") {
    return (
      <div className="item-card-cta">
        <div className="cta-icon">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.8}
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="12" cy="12" r="10" />
            <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
          </svg>
        </div>
        <h3 className="cta-title">{ctaTitle}</h3>
        <button onClick={onCtaClick} className="cta-btn">
          {ctaButtonText}
        </button>
      </div>
    );
  }

  // Ensure item is provided for the other product card layouts
  if (!item) return null;

  // 1. Render Featured Card
  if (variant === "featured") {
    return (
      <Link href={`/product/${(item as any).id || 1}`} style={{ textDecoration: 'none', color: 'inherit', display: 'block' }}>
        <div className="item-card-featured">
          {item.tag && <div className="card-badge">{item.tag}</div>}
          <div className="card-media">
            <img src={item.imageUrl} alt={item.title} />
          </div>
          <div className="card-details">
            <div className="card-title-row">
              <h3 className="item-title">{item.title}</h3>
              <div className="item-price-block">
                <span className="item-price">${item.price}</span>
                <span className="item-price-unit">per {item.priceUnit}</span>
              </div>
            </div>
            <p className="item-description">{item.description}</p>
          </div>
        </div>
      </Link>
    );
  }

  // 2. Render Small Horizontal Card
  if (variant === "small") {
    return (
      <Link href={`/product/${(item as any).id || 1}`} style={{ textDecoration: 'none', color: 'inherit', display: 'block' }}>
        <div className="item-card-small">
          <div className="card-media">
            <img src={item.imageUrl} alt={item.title} />
          </div>
          <div className="card-details">
            <span className="item-category">{item.category}</span>
            <h4 className="item-title">{item.title}</h4>
            <span className="item-price">
              ${item.price} / {item.priceUnit}
            </span>
          </div>
          <div className="plus-button-overlay">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2.5}
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="12" y1="5" x2="12" y2="19" />
              <line x1="5" y1="12" x2="19" y2="12" />
            </svg>
          </div>
        </div>
      </Link>
    );
  }

  // 3. Render Regular Grid Card
  const isDemand = item.type === "demand";

  return (
    <Link href={`/product/${(item as any).id || 1}`} style={{ textDecoration: 'none', color: 'inherit', display: 'block' }}>
      <div className={`item-card-regular ${isDemand ? "is-demand" : "is-supply"}`}>
        <div className="card-media">
          {isDemand || !item.imageUrl ? (
            <div className="media-placeholder">
              <div className="placeholder-icon-container">
                <svg
                  className="placeholder-icon"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.2}
                >
                  <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
                  <circle cx="12" cy="13" r="4" />
                </svg>
              </div>
              <span className="placeholder-text">VISUAL REFERENCE UNAVAILABLE</span>
            </div>
          ) : (
            <img src={item.imageUrl} alt={item.title} />
          )}
          
          {/* Card Badge Overlay */}
          <div className={`card-badge-overlay ${isDemand ? "badge-demand" : "badge-supply"}`}>
            {isDemand ? "ITEM WANTED" : "AVAILABLE TO RENT"}
          </div>
        </div>

        <div className="card-details">
          <div className="card-header-row">
            <h4 className="item-title">{item.title}</h4>
            <span className="item-price">
              {isDemand ? `OFFER: $${item.price}/D` : `$${item.price} / ${item.priceUnit?.toUpperCase()}`}
            </span>
          </div>
          
          <p className="item-desc">{item.description}</p>
          
          <div className="card-action-row">
            <span className="item-location">
              {isDemand ? `WANTED IN ${item.location?.toUpperCase() || "ANYWHERE"}` : `LOCATED IN ${item.location?.toUpperCase() || "ANYWHERE"}`}
            </span>
            
            {isDemand ? (
              <button className="fulfill-btn" onClick={(e) => e.preventDefault()}>FULFILL</button>
            ) : (
              <button className="bookmark-btn" aria-label="Bookmark listing" onClick={(e) => e.preventDefault()}>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.8}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
                </svg>
              </button>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}
