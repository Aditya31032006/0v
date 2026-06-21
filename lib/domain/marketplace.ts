export interface MarketplaceItem {
  id: string;
  title: string;
  description: string;
  price: number;
  priceUnit: string; // e.g. "Day", "Hour"
  category: string;  // e.g. "Electronics", "Outdoor", "Tools", "Furniture", "Aviation"
  imageUrl: string;
  isAvailable: boolean;
  tag?: string;      // e.g. "AVAILABLE NOW", "ASSET ID: ..."
  type?: "supply" | "demand";
  location?: string;
}

export interface SidebarItem {
  id: string;
  label: string;
  icon: string;      // icon name for custom SVGs or icons
  href: string;
}

export interface UserProfile {
  name: string;
  role: string;
  isVerified: boolean;
  avatarUrl?: string;
}
