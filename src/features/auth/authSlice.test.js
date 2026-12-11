import { describe, it, expect } from "vitest";
import authReducer, { login, logout } from "./authSlice";

describe("Authentication Slice Tests", () => {
  it("logs in a user", () => {
    const user = {
      name: "Suchana",
      email: "suchana@example.com"
    };

    const state = authReducer(
      undefined,
      login(user)
    );

    expect(state.user).toEqual(user);
    expect(state.isAuthenticated).toBe(true);
  });

  it("logs out a user", () => {
    const initialState = {
      user: {
        name: "Suchana",
        email: "suchana@example.com"
      },
      isAuthenticated: true
    };

    const state = authReducer(initialState, logout());

    expect(state.user).toBe(null);
    expect(state.isAuthenticated).toBe(false);
  });
});