/// <reference types="vitest" />

import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { MemoryRouter } from "react-router-dom";
import PostItem from "./PostItem";

/* Mock navigate so page redirects can be checked */
const mockNavigate = vi.fn();

/* Override react-router's useNavigate for controlled behavior in tests */
vi.mock("react-router-dom", async () => {
  const actual: any = await vi.importActual("react-router-dom");
  return {
    ...actual,
    useNavigate: () => mockNavigate,
  };
});

/* Mock AuthContext to simulate a logged-in user */
vi.mock("../context/AuthContext", () => ({
  useAuth: () => ({
    user: { uid: 100, username: "TestUser", verified: true },
  }),
}));

/* Mock NotificationContext to prevent provider errors */
vi.mock("../context/NotificationContext", () => ({
  useNotification: () => ({
    addNotification: vi.fn(),
  }),
}));

describe("PostItem page", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    
    globalThis.alert = vi.fn(); 
    globalThis.fetch = vi.fn(); 
  });

  it("posts an item successfully and navigates to my listings", async () => {
    /* Mock backend call: POST success */
    (globalThis.fetch as any).mockResolvedValue({
      ok: true,
      text: async () => "Success",
      json: async () => ({}),
    });

    /* Render inside memory router so navigation works in tests */
    render(
      <MemoryRouter>
        <PostItem />
      </MemoryRouter>
    );

    /* Fill input fields */
    fireEvent.change(screen.getByPlaceholderText(/Enter item name/i), {
      target: { value: "Test Chair" },
    });
    fireEvent.change(screen.getByPlaceholderText(/Enter item description/i), {
      target: { value: "Wooden chair" },
    });
    fireEvent.change(screen.getByPlaceholderText(/Enter a price/i), {
      target: { value: "25.50" },
    });

    /* Submit form */
    fireEvent.click(screen.getByRole("button", { name: /Post Item/i }));

    /* Ensure success alert + navigation happened */
    await waitFor(() => {
      expect(globalThis.alert).toHaveBeenCalledWith(expect.stringContaining("Item posted!"));
      expect(mockNavigate).toHaveBeenCalledWith("/mylistings");
    });

    /* Verify correct API call structure */
    expect(globalThis.fetch).toHaveBeenCalledWith(
      "http://localhost:5000/items",
      expect.objectContaining({
        method: "POST",
        body: expect.any(FormData),
      })
    );
  });
});