import React, { useState } from "react";
import { MarketplaceItem } from "../../lib/domain/marketplace";
import ItemCard from "./ItemCard";

interface ActivityStreamProps {
  items: MarketplaceItem[];
  loading: boolean;
  viewMode: "grid" | "list";
  onViewModeChange: (mode: "grid" | "list") => void;
  isSearchActive: boolean;
  onBrowseAll: () => void;
  appliedQuery?: string;
}

export default function ActivityStream({
  items,
  loading,
  viewMode,
  onViewModeChange,
  isSearchActive,
  onBrowseAll,
  appliedQuery = "",
}: ActivityStreamProps) {
  const [activeTab, setActiveTab] = useState<"supply" | "demand">("supply");

  if (loading) {
    return (
      <div className="marketplace-loader">
        <span>Polling marketplace state...</span>
      </div>
    );
  }

  // Filter items based on selected tab if search is active
  const filteredItems = isSearchActive
    ? items.filter((item) => {
        const itemType = item.type || "supply";
        return itemType === activeTab;
      })
    : items;

  // Split items for asymmetric mockup layout (non-search)
  const featuredItem = items[0];
  const rightColumnItems = items.slice(1, 4);
  const bottomRowItems = items.slice(4);

  // Compute category breadcrumbs based on results
  const matchingCategory = items.length > 0 ? items[0].category.toUpperCase() : "CAMERAS";

  return (
    <section className="marketplace-stream">
      {/* Stream Header */}
      {isSearchActive ? (
        <div className="stream-section-header search-results-header">
          <div className="stream-title-block">
            <span className="stream-meta breadcrumbs">
              MARKETPLACE / SEARCH / {matchingCategory}
            </span>
            <div className="search-query-row">
              <h2 className="search-results-title">
                Showing results for: <i>'{appliedQuery}'</i>
              </h2>
              <button className="edit-query-btn" aria-label="Edit Search">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="edit-icon"
                >
                  <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                  <path d="M18.5 2.5a2.121 2.121 0 1 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                </svg>
              </button>
            </div>
          </div>

          {/* Toggle between Supply & Demand */}
          <div className="search-type-toggles">
            <button
              onClick={() => setActiveTab("supply")}
              className={`toggle-tab-btn ${activeTab === "supply" ? "active" : ""}`}
            >
              AVAILABLE ITEMS (SUPPLY)
            </button>
            <button
              onClick={() => setActiveTab("demand")}
              className={`toggle-tab-btn ${activeTab === "demand" ? "active" : ""}`}
            >
              WANTED REQUESTS (DEMAND)
            </button>
          </div>
        </div>
      ) : (
        <div className="stream-section-header">
          <div className="stream-title-block">
            <span className="stream-meta">Real-time Stream</span>
            <h2 className="stream-title">Live Marketplace Activity</h2>
          </div>

          <div className="stream-toggles">
            <button
              onClick={() => onViewModeChange("grid")}
              className={`toggle-icon-btn ${viewMode === "grid" ? "active" : ""}`}
              aria-label="Grid view"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="3" y="3" width="7" height="7" />
                <rect x="14" y="3" width="7" height="7" />
                <rect x="14" y="14" width="7" height="7" />
                <rect x="3" y="14" width="7" height="7" />
              </svg>
            </button>
            <button
              onClick={() => onViewModeChange("list")}
              className={`toggle-icon-btn ${viewMode === "list" ? "active" : ""}`}
              aria-label="List view"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            </button>
          </div>
        </div>
      )}

      {/* Grid Layouts */}
      {isSearchActive ? (
        // Standard grid for active searches
        filteredItems.length === 0 ? (
          <div className="marketplace-no-results-premium">
            <div className="no-results-icon">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.2}
              >
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
                <line x1="8" y1="11" x2="14" y2="11" />
              </svg>
            </div>
            <h3 className="no-results-title">No matching results found</h3>
            <p className="no-results-text">
              We couldn't find any {activeTab === "supply" ? "available items to rent" : "wanted requests"} matching '{appliedQuery}'.
            </p>
            <button className="create-request-cta-btn">
              {activeTab === "supply" ? "Post a Request to Rent" : "List an Item to Rent"}
            </button>
          </div>
        ) : (
          <div className="activity-bottom-row search-results-grid" style={{ marginTop: 0 }}>
            {filteredItems.map((item) => (
              <ItemCard key={item.id} variant="regular" item={item} />
            ))}
            {/* Always append Browse All CTA card */}
            <ItemCard variant="cta" onCtaClick={onBrowseAll} />
          </div>
        )
      ) : (
        // High-fidelity asymmetrical dashboard mockup for non-search
        <>
          <div className="marketplace-activity-grid">
            {/* Featured Item on Left */}
            <div className="activity-left-pane">
              <ItemCard variant="featured" item={featuredItem} />
            </div>

            {/* Smaller Items Column on Right */}
            <div className="activity-right-pane">
              {rightColumnItems.map((item) => (
                <ItemCard key={item.id} variant="small" item={item} />
              ))}
            </div>
          </div>

          {/* Bottom Grid Row */}
          <div className="activity-bottom-row">
            {bottomRowItems.map((item) => (
              <ItemCard key={item.id} variant="regular" item={item} />
            ))}
            {/* Browse All CTA card */}
            <ItemCard variant="cta" onCtaClick={onBrowseAll} />
          </div>
        </>
      )}
    </section>
  );
}
