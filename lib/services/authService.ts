import { LoginCredentials, RegisterCredentials, AuthResponse } from "../domain/auth";

export const authService = {
  /**
   * Performs a sign-in request
   */
  async login(credentials: LoginCredentials): Promise<AuthResponse> {
    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(credentials),
    });

    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.message || "Login authorization failed");
    }
    return data;
  },

  /**
   * Performs an account registration request
   */
  async register(credentials: RegisterCredentials): Promise<AuthResponse> {
    const res = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(credentials),
    });

    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.message || "Account creation failed");
    }
    return data;
  },

  /**
   * Clears credentials to sign out
   */
  async logout(): Promise<void> {
    // Clear cookies by setting maxAge to 0
    document.cookie = "accessToken=; Max-Age=0; path=/";
  }
};
