import { describe, expect, it } from "vitest";
import { contactSchema } from "./contact.schema";

describe("contactSchema", () => {
  const valid = { name: "Ada", email: "ada@example.com", subject: "", message: "Hello there, I have a question." };

  it("accepts valid input with an optional subject", () => {
    expect(contactSchema.safeParse(valid).success).toBe(true);
  });

  it("rejects short names, bad emails and short messages", () => {
    expect(contactSchema.safeParse({ ...valid, name: "A" }).success).toBe(false);
    expect(contactSchema.safeParse({ ...valid, email: "x" }).success).toBe(false);
    expect(contactSchema.safeParse({ ...valid, message: "hi" }).success).toBe(false);
  });
});
