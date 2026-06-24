import axios from "axios";

export const imagekitService = {
  /**
   * Uploads a File object to ImageKit using their API
   */
  async uploadImage(file: File): Promise<{ url: string; fileId: string }> {
    const privateKey = process.env.IMAGEKIT_PRIVATE_KEY || "";
    const authHeader = "Basic " + Buffer.from(privateKey + ":").toString("base64");

    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    const base64File = buffer.toString("base64");
    const base64DataUri = `data:${file.type};base64,${base64File}`;

    const formData = new FormData();
    formData.append("file", base64DataUri);
    formData.append("fileName", file.name || `image_${Date.now()}`);

    // Dynamically extract folder path suffix from IMAGEKIT_URL_ENDPOINT (e.g. "v0" from "https://ik.imagekit.io/HDU/v0")
    const urlEndpoint = process.env.IMAGEKIT_URL_ENDPOINT || "";
    const cleanUrl = urlEndpoint.replace("https://ik.imagekit.io/", "");
    const segments = cleanUrl.split("/").filter(Boolean);
    if (segments.length > 1) {
      const folderPath = "/" + segments.slice(1).join("/");
      formData.append("folder", folderPath);
    }

    const response = await axios.post("https://upload.imagekit.io/api/v1/files/upload", formData, {
      headers: {
        "Authorization": authHeader,
      },
    });

    const data = response.data;
    if (!data || !data.url || !data.fileId) {
      throw new Error("Invalid response from ImageKit upload");
    }

    return {
      url: data.url,
      fileId: data.fileId,
    };
  },
};
