import { query as defaultQuery } from "../db";

const runQuery = (executor: any, text: string, params?: any[]) => {
  if (typeof executor === "function") {
    return executor(text, params);
  }
  return executor.query(text, params);
};

export const listingQueries = {
  /**
   * Inserts a new listing record
   */
  async insertListing(
    id: string,
    ownerId: string,
    title: string,
    description: string,
    city: string,
    executor: any = defaultQuery
  ) {
    return runQuery(
      executor,
      `INSERT INTO listings (id, owner_id, title, description, city, is_active, created_at, updated_at)
       VALUES ($1, $2, $3, $4, $5, $6, NOW(), NOW())`,
      [id, ownerId, title, description, city, true]
    );
  },

  /**
   * Inserts pricing plans for a listing
   */
  async insertListingPricing(
    id: string,
    listingId: string,
    pricePerUnit: number,
    unit: string,
    executor: any = defaultQuery
  ) {
    return runQuery(
      executor,
      `INSERT INTO listing_pricing (id, listing_id, price_per_unit, unit)
       VALUES ($1, $2, $3, $4)`,
      [id, listingId, pricePerUnit, unit]
    );
  },

  /**
   * Inserts image records for a listing
   */
  async insertListingImage(
    id: string,
    listingId: string,
    imageUrl: string,
    imageProvider: string,
    providerFileId: string,
    isPrimary: boolean,
    executor: any = defaultQuery
  ) {
    return runQuery(
      executor,
      `INSERT INTO listing_images (id, listing_id, image_url, image_provider, provider_file_id, is_primary, created_at)
       VALUES ($1, $2, $3, $4, $5, $6, NOW())`,
      [id, listingId, imageUrl, imageProvider, providerFileId, isPrimary]
    );
  },

  /**
   * Updates search summary and embedding references
   */
  async updateListingSearchSummary(
    listingId: string,
    searchSummary: string,
    embeddingId: string,
    executor: any = defaultQuery
  ) {
    return runQuery(
      executor,
      `UPDATE listings 
       SET search_summary = $1, embedding_id = $2, updated_at = NOW() 
       WHERE id = $3`,
      [searchSummary, embeddingId, listingId]
    );
  },

  /**
   * Fetches multiple listings by their IDs along with their pricing and images
   */
  async getListingsByIds(ids: string[], executor: any = defaultQuery) {
    if (!ids || ids.length === 0) {
      return { rows: [] };
    }
    return runQuery(
      executor,
      `SELECT 
        l.id,
        l.owner_id,
        l.title,
        l.description,
        l.city,
        l.is_active,
        l.created_at,
        l.updated_at,
        COALESCE(
          (SELECT json_agg(json_build_object('pricePerUnit', lp.price_per_unit, 'unit', lp.unit))
           FROM listing_pricing lp 
           WHERE lp.listing_id = l.id), 
          '[]'::json
        ) AS pricing,
        COALESCE(
          (SELECT json_agg(json_build_object('imageUrl', li.image_url, 'isPrimary', li.is_primary))
           FROM listing_images li 
           WHERE li.listing_id = l.id), 
          '[]'::json
        ) AS images
      FROM listings l
      WHERE l.id = ANY($1) AND l.is_active = true`,
      [ids]
    );
  },

  /**
   * Fetches all active listings in the system
   */
  async getAllActiveListings(executor: any = defaultQuery) {
    return runQuery(
      executor,
      `SELECT 
        l.id,
        l.owner_id,
        l.title,
        l.description,
        l.city,
        l.is_active,
        l.created_at,
        l.updated_at,
        COALESCE(
          (SELECT json_agg(json_build_object('pricePerUnit', lp.price_per_unit, 'unit', lp.unit))
           FROM listing_pricing lp 
           WHERE lp.listing_id = l.id), 
          '[]'::json
        ) AS pricing,
        COALESCE(
          (SELECT json_agg(json_build_object('imageUrl', li.image_url, 'isPrimary', li.is_primary))
           FROM listing_images li 
           WHERE li.listing_id = l.id), 
          '[]'::json
        ) AS images
      FROM listings l
      WHERE l.is_active = true
      ORDER BY l.created_at DESC`
    );
  }
};
