import { MarketplaceItem } from "../domain/marketplace";

// High-fidelity mock items aligned with the screenshot mockup
const MOCK_ITEMS: MarketplaceItem[] = [
  {
    id: "item-1",
    title: "RED Komodo 6K Cinema Package",
    description: "Professional cinematography kit including lenses, monitors, and stabilization rigging. Located in Berlin Mitte.",
    price: 240,
    priceUnit: "Day",
    category: "Electronics",
    imageUrl: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=800&auto=format&fit=crop",
    isAvailable: true,
    tag: "AVAILABLE NOW",
    type: "supply",
    location: "Berlin Mitte"
  },
  {
    id: "item-2",
    title: "Leica M11 Body",
    description: "Masterpiece digital rangefinder optical camera body with 60MP resolution sensor.",
    price: 85,
    priceUnit: "Day",
    category: "Electronics",
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuBv4flwOhmXjv2jvN-vC8sbI-_CDfKdPzyDlaL8xSC0v0ebo9EfOYxlqCNx7uII7Ewx3LRUHAMnqBOg4enrcJkkHdcXTYNdBbJYnrLTMKig1KXLwamh_hui48HnmnoQ9DgkKp9aDe9j2i8G_5Dgm294jOn-y3qXtF1_vS5vFY8FxzI-gEUxeOkmbhODiqI-G4Lh-AicXhPb6X5W_kuOSNq_CaVb3FeDkbcy_3G6Y_FMhTL1As_iTUX51aDBAKUss-Dv6kXl8Jq_XnFr",
    isAvailable: true,
    tag: "Grade A+",
    type: "supply",
    location: "Munich"
  },
  {
    id: "item-3",
    title: "Specialized S-Works MTB",
    description: "Sleek high-performance cross-country mountain bike with carbon fiber frame.",
    price: 45,
    priceUnit: "Day",
    category: "Outdoor",
    imageUrl: "https://images.unsplash.com/photo-1485965120184-e220f721d03e?q=80&w=500&auto=format&fit=crop",
    isAvailable: true,
    tag: "Carbon S-Works",
    type: "supply",
    location: "Stuttgart"
  },
  {
    id: "item-4",
    title: "Hilti Rotary Hammer",
    description: "Heavy-duty rotary hammer drill for concrete drilling and light chiseling jobs.",
    price: 30,
    priceUnit: "Day",
    category: "Tools",
    imageUrl: "https://images.unsplash.com/photo-1504148455328-c376907d081c?q=80&w=500&auto=format&fit=crop",
    isAvailable: true,
    tag: "High Power",
    type: "supply",
    location: "Hamburg"
  },
  {
    id: "item-5",
    title: "Herman Miller Aeron (Size B)",
    description: "Ergonomic mesh office chair with lumbar support in full graphite black.",
    price: 12,
    priceUnit: "Day",
    category: "Furniture",
    imageUrl: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?q=80&w=500&auto=format&fit=crop",
    isAvailable: true,
    tag: "Ergonomic",
    type: "supply",
    location: "Frankfurt"
  },
  {
    id: "item-6",
    title: "DJI Mavic 3 Pro Cine",
    description: "Premium tri-camera cine drone supporting Apple ProRes recording.",
    price: 60,
    priceUnit: "Day",
    category: "Aviation",
    imageUrl: "https://images.unsplash.com/photo-1527977966376-1c8408f9f108?q=80&w=500&auto=format&fit=crop",
    isAvailable: true,
    tag: "Pro Cine",
    type: "supply",
    location: "Cologne"
  },
  {
    id: "item-7",
    title: "Sony A7R V",
    description: "Complete kit including 24-70mm f/2.8 GM lens and 2x batteries.",
    price: 85,
    priceUnit: "Day",
    category: "Cameras",
    imageUrl: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=500&auto=format&fit=crop",
    isAvailable: true,
    tag: "AVAILABLE TO RENT",
    type: "supply",
    location: "Brooklyn, NY"
  },
  {
    id: "item-8",
    title: "Canon EOS R5",
    description: "Urgent request for high-res stills project starting Friday. Prefer clean body.",
    price: 120,
    priceUnit: "Day",
    category: "Cameras",
    imageUrl: "",
    isAvailable: true,
    tag: "ITEM WANTED",
    type: "demand",
    location: "Manhattan"
  },
  {
    id: "item-9",
    title: "Leica M11 Black",
    description: "Body only. Pristine condition, used for street photography. Rangefinder calibration checked.",
    price: 140,
    priceUnit: "Day",
    category: "Cameras",
    imageUrl: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=500&auto=format&fit=crop",
    isAvailable: true,
    tag: "AVAILABLE TO RENT",
    type: "supply",
    location: "Jersey City"
  },
  {
    id: "item-10",
    title: "BMPCC 6K Pro Rig",
    description: "Full cine rig including SmallRig cage, T7 SSD, and Sigma 18-35mm lens.",
    price: 110,
    priceUnit: "Day",
    category: "Cameras",
    imageUrl: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?q=80&w=500&auto=format&fit=crop",
    isAvailable: true,
    tag: "AVAILABLE TO RENT",
    type: "supply",
    location: "Queens, NY"
  }
];

export const marketplaceService = {
  /**
   * Fetches marketplace items and supports client-side filtering by search string
   */
  async getItems(searchQuery?: string): Promise<MarketplaceItem[]> {
    // Artificial latency to mock loading behavior
    await new Promise((resolve) => setTimeout(resolve, 300));
    
    if (!searchQuery || !searchQuery.trim()) {
      return [...MOCK_ITEMS];
    }
    
    const query = searchQuery.toLowerCase().trim();
    return MOCK_ITEMS.filter(
      (item) =>
        item.title.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query)
    );
  }
};
