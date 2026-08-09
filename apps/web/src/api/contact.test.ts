import { describe, expect, it, vi } from "vitest";
import { dummyJsonClient } from "../services/dummyjson-client";
import { postContact } from "./contact";

vi.mock("../services/dummyjson-client", () => ({
  dummyJsonClient: { post: vi.fn() }
}));

describe("postContact", () => {
  it("posts the contact payload to the contact endpoint", async () => {
    const response = { success: true, message: "Your message has been sent successfully." };
    vi.mocked(dummyJsonClient.post).mockResolvedValue(response);

    const payload = { name: "Ada", email: "ada@example.com", message: "Hello" };
    const result = await postContact(payload);

    expect(dummyJsonClient.post).toHaveBeenCalledWith("/c/d46d-a885-4d10-afc3", payload);
    expect(result).toBe(response);
  });
});
