import axios from "axios";
import type { EnquiryFormValues } from "./schema";

const baseURL = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";

export const api = axios.create({
  baseURL,
  headers: { "Content-Type": "application/json" }
});

export async function submitEnquiry(payload: EnquiryFormValues) {
  const response = await api.post("/api/enquiry", payload);
  return response.data as {
    success: boolean;
    message: string;
    data?: unknown;
  };
}
