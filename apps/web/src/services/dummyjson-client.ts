import { createHttpClient } from "@react-workshop/http-client";

export const dummyJsonClient = createHttpClient({
  baseURL: "https://dummyjson.com",
  timeout: 10_000
});
