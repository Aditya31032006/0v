import { useState, useEffect, useCallback } from "react";
import { MarketplaceItem } from "../lib/domain/marketplace";
import { marketplaceService } from "../lib/services/marketplaceService";

export function useMarketplace() {
  const [isSidebarExpanded, setIsSidebarExpanded] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [appliedQuery, setAppliedQuery] = useState("");
  const [items, setItems] = useState<MarketplaceItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  // Load items from service
  const loadItems = useCallback(async (query: string) => {
    try {
      setLoading(true);
      const data = await marketplaceService.getItems(query);
      setItems(data);
    } catch (err) {
      console.error("Failed to load marketplace items:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  // Fetch initial items
  useEffect(() => {
    loadItems(appliedQuery);
  }, [appliedQuery, loadItems]);

  const toggleSidebar = () => {
    setIsSidebarExpanded((prev) => !prev);
  };

  const handleSearchSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setAppliedQuery(searchQuery);
  };

  const handleSearchClear = () => {
    setSearchQuery("");
    setAppliedQuery("");
  };

  return {
    isSidebarExpanded,
    toggleSidebar,
    searchQuery,
    setSearchQuery,
    appliedQuery,
    handleSearchSubmit,
    handleSearchClear,
    items,
    loading,
    viewMode,
    setViewMode,
  };
}
export default useMarketplace;
