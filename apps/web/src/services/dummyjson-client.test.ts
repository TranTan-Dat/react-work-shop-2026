import { describe, expect, it } from "vitest";
import { dummyJsonClient } from "./dummyjson-client";

describe("dummyJsonClient", () => {
  it("is configured with the dummyjson base URL", () => {
    expect(dummyJsonClient.instance.defaults.baseURL).toBe("https://dummyjson.com");
  });
});
