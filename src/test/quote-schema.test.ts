import { describe, expect, it } from "vitest";
import { quoteSchema } from "@/lib/quote-schema";

const validRequest = {
  fullName: "Test Customer",
  phone: "780-555-0100",
  email: "customer@example.com",
  projectType: "Driveway",
  projectLocation: "Edmonton",
  projectDetails: "Replace the existing residential driveway.",
  preferredContact: "Phone",
  website: "",
} as const;

describe("Quote request validation", () => {
  it("accepts every project detail needed to follow up", () => {
    expect(quoteSchema.parse(validRequest)).toEqual(validRequest);
  });

  it("rejects an invalid email address", () => {
    const result = quoteSchema.safeParse({ ...validRequest, email: "not-an-email" });
    expect(result.success).toBe(false);
  });

  it("rejects project details under ten characters", () => {
    const result = quoteSchema.safeParse({ ...validRequest, projectDetails: "Too short" });
    expect(result.success).toBe(false);
  });

  it("rejects an unsupported preferred contact method", () => {
    const result = quoteSchema.safeParse({ ...validRequest, preferredContact: "Text" });
    expect(result.success).toBe(false);
  });
});
