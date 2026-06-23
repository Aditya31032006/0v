import axios from "axios";

export const mistralService = {
  /**
   * Generates a semantic search summary from Title, Description, and City using Mistral
   */
  async generateSearchSummary(title: string, description: string, city: string): Promise<string> {
    const apiKey = process.env.MISTRAL_KEY || "";
    const promptMessage = `Create a concise semantic search summary for a rental marketplace listing.
Include common search terms, synonyms, potential use cases and category understanding.
Maximum 150 words.

Title:
${title}

Description:
${description}

City:
${city}`;

    const response = await axios.post(
      "https://api.mistral.ai/v1/chat/completions",
      {
        model: "mistral-small-latest",
        messages: [{ role: "user", content: promptMessage }],
      },
      {
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${apiKey}`,
        },
      }
    );

    const content = response.data?.choices?.[0]?.message?.content?.trim();
    if (!content) {
      throw new Error("Mistral did not return any search summary content");
    }

    return content;
  },

  /**
   * Generates an embedding vector for a given search text
   */
  async generateEmbedding(text: string): Promise<number[]> {
    const apiKey = process.env.MISTRAL_KEY || "";

    const response = await axios.post(
      "https://api.mistral.ai/v1/embeddings",
      {
        model: "mistral-embed",
        input: [text],
      },
      {
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${apiKey}`,
        },
      }
    );

    const embedding = response.data?.data?.[0]?.embedding;
    if (!embedding) {
      throw new Error("Mistral did not return embedding vector data");
    }

    return embedding;
  },
};
