"use client";
import useMarketplace from "../hooks/useMarketplace";
import Hero from "../components/marketplace/Hero";
import ActivityStream from "../components/marketplace/ActivityStream";

export default function Home() {
  const {
    searchQuery,
    setSearchQuery,
    appliedQuery,
    handleSearchSubmit,
    handleSearchClear,
    items,
    loading,
    viewMode,
    setViewMode,
  } = useMarketplace();

  return (
    <>
      {/* Hero Section (Search & Actions) */}
      <Hero
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onSearchSubmit={handleSearchSubmit}
      />

      {/* Live Marketplace Activity Stream */}
      <ActivityStream
        items={items}
        loading={loading}
        viewMode={viewMode}
        onViewModeChange={setViewMode}
        isSearchActive={!!appliedQuery}
        onBrowseAll={handleSearchClear}
        appliedQuery={appliedQuery}
      />
    </>
  );
}
