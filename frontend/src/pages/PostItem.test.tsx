/// <reference types="vitest" />
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { MemoryRouter } from "react-router-dom";
import PostItem from "./PostItem";

// Mock useNavigate from react-router-dom
vi.mock("react-router-dom", async (importOriginal) => {
  const actual = await importOriginal();
  return {
    ...actual,
    useNavigate: () => mockNavigate,
  };
});

const mockNavigate = vi.fn();

describe("PostItem page", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    globalThis.alert = vi.fn();
  });

  it("posts an item successfully and navigates home", async () => {
    // Mock fetch: first POST, then GET
    const mockFetch = vi.fn()
      .mockResolvedValueOnce({ ok: true }) // POST
      .mockResolvedValueOnce({
        ok: true,
        json: async () => [
          { id: 1, name: "Test Chair", description: "Wooden chair", price: 25.5 },
        ],
      });
    globalThis.fetch = mockFetch as any;

    // Render component
    render(
      <MemoryRouter>
        <PostItem />
      </MemoryRouter>
    );

    // Fill out the form
    fireEvent.change(screen.getByLabelText(/Name/i), { target: { value: "Test Chair" } });
    fireEvent.change(screen.getByLabelText(/Description/i), { target: { value: "Wooden chair" } });
    fireEvent.change(screen.getByLabelText(/Price/i), { target: { value: "25.5" } });

    // Submit form
    fireEvent.click(screen.getByRole("button", { name: /Post Item/i }));

    // Wait for alert + navigation
    await waitFor(() => {
      expect(globalThis.alert).toHaveBeenCalledWith("Item posted successfully!");
      expect(mockNavigate).toHaveBeenCalledWith("/");
    });

    // Verify fetch was called with correct arguments
    expect(mockFetch).toHaveBeenCalledWith(
      "http://localhost:5000/items",
      expect.objectContaining({
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: "Test Chair",
          description: "Wooden chair",
          price: 25.5,
        }),
      })
    );
  });
});
