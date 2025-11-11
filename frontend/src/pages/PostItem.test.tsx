// frontend/src/pages/PostItem.test.tsx
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { MemoryRouter } from "react-router-dom";
import PostItem from "./PostItem";

// ✅ Top-level mocks
const mockNavigate = vi.fn();
vi.mock("react-router-dom", async (importOriginal) => {
  const actualModule = (await importOriginal()) as Record<string, unknown>;
  return { ...actualModule, useNavigate: () => mockNavigate };
});


describe("PostItem Page", () => {
  // Reset mocks before each test
  beforeEach(() => {
    globalThis.fetch = vi.fn().mockResolvedValue({ ok: true });
    globalThis.alert = vi.fn();
    mockNavigate.mockReset();
  });

  it("submits the form and handles success", async () => {
    render(
      <MemoryRouter>
        <PostItem />
      </MemoryRouter>
    );

    // Fill out the form
    fireEvent.change(screen.getByLabelText(/Name/i), { target: { value: "Chair" } });
    fireEvent.change(screen.getByLabelText(/Description/i), { target: { value: "Wooden chair" } });
    fireEvent.change(screen.getByLabelText(/Price/i), { target: { value: "20" } });

    // Submit the form
    fireEvent.submit(screen.getByRole("button", { name: /Post Item/i }));

    // Wait for async code to complete
    await waitFor(() => {
      expect(globalThis.fetch).toHaveBeenCalledWith(
        "http://localhost:5000/items",
        expect.objectContaining({
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name: "Chair", description: "Wooden chair", price: 20 }),
        })
      );

      expect(globalThis.alert).toHaveBeenCalledWith("Item posted successfully!");
      expect(mockNavigate).toHaveBeenCalledWith("/home");
    });
  });
});
