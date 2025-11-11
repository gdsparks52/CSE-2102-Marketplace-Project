// src/api/postItem.test.ts
import { describe, it, expect, vi } from "vitest";
import { postItem } from "./postItem";

describe("postItem", () => {
  it("calls fetch with correct parameters", async () => {
    const mockFetch = vi.fn().mockResolvedValue({ ok: true });
    globalThis.fetch = mockFetch as any;

    const data = { name: "Chair", description: "Wooden chair", price: 20 };
    await postItem(data);

    expect(mockFetch).toHaveBeenCalledWith(
      "http://localhost:5000/items",
      expect.objectContaining({
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      })
    );
  });
});
