import axios from "axios";

const apiUrl = process.env.NEXT_PUBLIC_API_URL?.trim();

export const apiClient = apiUrl
  ? axios.create({
      baseURL: apiUrl,
      timeout: 10_000,
      headers: { Accept: "application/json" },
    })
  : null;
