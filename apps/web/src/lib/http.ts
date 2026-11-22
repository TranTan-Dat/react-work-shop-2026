import { createHttpClient } from "@react-workshop/http-client";
import { API_BASE_URL } from "../app/config";

export const http = createHttpClient({
  baseURL: API_BASE_URL,
  timeout: 10_000,
});
