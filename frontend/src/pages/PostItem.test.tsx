/// <reference types="vitest" />

/* Testing imports */
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { MemoryRouter } from "react-router-dom";
import PostItem from "./PostItem";

/* Mock navigate so page redirects can be checked */
const mockNavigate = vi.fn();

/* Override react-router's useNavigate for controlled behavior in tests */
vi.mock("react-router-dom", async () => {
  const actual: any = await vi.importActual<typeof import("react-router-dom")>(
    "react-router-dom"
  );
  return {
    ...actual,
    useNavigate: () => mockNavigate,
  };
});

describe("PostItem page", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    globalThis.alert = vi.fn();  /* block real alerts during tests */
  });

  it("posts an item successfully and navigates home", async () => {
    /* Mock backend calls: first POST success, then refreshed item list */
    const mockFetch = vi.fn()
      .mockResolvedValueOnce({ ok: true })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => [
          { id: 1, name: "Test Chair", description: "Wooden chair", price: 25.5 },
        ],
      });
    globalThis.fetch = mockFetch as any;

    /* Render inside memory router so navigation works in tests */
    render(
      <MemoryRouter>
        <PostItem />
      </MemoryRouter>
    );

    /* Fill input fields */
    fireEvent.change(screen.getByLabelText(/Name/i), {
      target: { value: "Test Chair" },
    });
    fireEvent.change(screen.getByLabelText(/Description/i), {
      target: { value: "Wooden chair" },
    });
    fireEvent.change(screen.getByLabelText(/Price/i), {
      target: { value: "25.5" },
    });

    /* Submit form */
    fireEvent.click(screen.getByRole("button", { name: /Post Item/i }));

    /* Ensure success alert + navigation happened */
    await waitFor(() => {
      expect(globalThis.alert).toHaveBeenCalledWith("Item posted successfully!");
      expect(mockNavigate).toHaveBeenCalledWith("/");
    });

    /* Verify correct API call structure */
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
