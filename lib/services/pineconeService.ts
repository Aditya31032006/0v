import axios from "axios";

let pineconeHostCache: string | null = null;

async function getPineconeHost(): Promise<string> {
  if (pineconeHostCache) return pineconeHostCache;

  const apiKey = process.env.PINECONE_API_KEY || process.env.PINECONE_API || "";
  const response = await axios.get("https://api.pinecone.io/indexes", {
    headers: { "Api-Key": apiKey },
  });

  const indexes = response.data?.indexes || [];
  const dbName = process.env.PINECONE_DB_NAME || "v0";
  const index = indexes.find((idx: any) => idx.name === dbName);

  if (!index) {
    throw new Error(`Pinecone index ${dbName} not found`);
  }

  pineconeHostCache = index.host;
  return index.host;
}

export const pineconeService = {
  /**
   * Upserts a vector and metadata into Pinecone
   */
  async upsertVector(
    listingId: string,
    values: number[],
    metadata: { listing_id: string; owner_id: string; city: string; is_active: boolean }
  ): Promise<void> {
    const apiKey = process.env.PINECONE_API_KEY || process.env.PINECONE_API || "";
    const host = await getPineconeHost();

    const response = await axios.post(
      `https://${host}/vectors/upsert`,
      {
        vectors: [
          {
            id: listingId,
            values,
            metadata,
          },
        ],
      },
      {
        headers: {
          "Content-Type": "application/json",
          "Api-Key": apiKey,
        },
      }
    );

    if (response.status < 200 || response.status >= 300) {
      throw new Error(`Pinecone vector upsert failed with status ${response.status}`);
    }
  },

  /**
   * Queries vectors from Pinecone serverless index
   */
  async queryVectors(
    vector: number[],
    topK: number = 10,
    filter?: Record<string, any>
  ): Promise<Array<{ id: string; score: number; metadata: any }>> {
    const apiKey = process.env.PINECONE_API_KEY || process.env.PINECONE_API || "";
    const host = await getPineconeHost();

    const response = await axios.post(
      `https://${host}/query`,
      {
        vector,
        topK,
        includeMetadata: true,
        filter,
      },
      {
        headers: {
          "Content-Type": "application/json",
          "Api-Key": apiKey,
        },
      }
    );

    if (response.status < 200 || response.status >= 300) {
      throw new Error(`Pinecone vector query failed with status ${response.status}`);
    }

    return response.data?.matches || [];
  },
};
