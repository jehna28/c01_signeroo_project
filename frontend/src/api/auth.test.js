import { describe, expect, test, vi, beforeEach } from "vitest";
import { registerUser, loginUser, loginWithGoogle } from "./auth";

// Mock fetch globally
const mockFetch = vi.fn();
global.fetch = mockFetch;

describe("Auth API", () => {
  const API_BASE_URL = "http://localhost:3000";

  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe("registerUser", () => {
    test("should successfully register a user", async () => {
      const formData = {
        username: "testuser",
        password: "password123",
        email: "test@example.com",
        firstname: "John",
        lastname: "Doe",
        region: "Cape Town"
      };

      const mockResponse = {
        user: {
          id: 1,
          username: "testuser",
          email: "test@example.com",
          firstname: "John",
          lastname: "Doe",
          region: "Cape Town"
        },
        token: "jwt-token-123"
      };

      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: () => Promise.resolve(mockResponse)
      });

      const result = await registerUser(formData);

      expect(mockFetch).toHaveBeenCalledWith(`${API_BASE_URL}/auth/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(formData)
      });
      expect(result).toEqual(mockResponse);
    });

    test("should throw error when registration fails with 400", async () => {
      const formData = {
        username: "testuser",
        password: "password123"
      };

      const errorResponse = { error: "All fields are required" };

      mockFetch.mockResolvedValueOnce({
        ok: false,
        status: 400,
        json: () => Promise.resolve(errorResponse)
      });

      await expect(registerUser(formData)).rejects.toThrow(
        "All fields are required"
      );
    });

    test("should throw error when username already exists", async () => {
      const formData = {
        username: "existinguser",
        password: "password123",
        email: "test@example.com",
        firstname: "John",
        lastname: "Doe",
        region: "Cape Town"
      };

      const errorResponse = { error: "Username already exists" };

      mockFetch.mockResolvedValueOnce({
        ok: false,
        status: 409,
        json: () => Promise.resolve(errorResponse)
      });

      await expect(registerUser(formData)).rejects.toThrow(
        "Username already exists"
      );
    });

    test("should handle network errors", async () => {
      const formData = {
        username: "testuser",
        password: "password123",
        email: "test@example.com",
        firstname: "John",
        lastname: "Doe",
        region: "Cape Town"
      };

      mockFetch.mockRejectedValueOnce(new Error("Network error"));

      await expect(registerUser(formData)).rejects.toThrow("Network error");
    });
  });

  describe("loginUser", () => {
    test("should successfully login a user", async () => {
      const username = "testuser";
      const password = "password123";

      const mockResponse = {
        user: {
          id: 1,
          username: "testuser",
          email: "test@example.com",
          firstname: "John",
          lastname: "Doe",
          region: "Cape Town"
        },
        token: "jwt-token-123"
      };

      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: () => Promise.resolve(mockResponse)
      });

      const result = await loginUser(username, password);

      expect(mockFetch).toHaveBeenCalledWith(`${API_BASE_URL}/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ username, password })
      });
      expect(result).toEqual(mockResponse);
    });

    test("should throw error for invalid credentials", async () => {
      const username = "wronguser";
      const password = "wrongpass";

      const errorResponse = { error: "Invalid credentials" };

      mockFetch.mockResolvedValueOnce({
        ok: false,
        status: 401,
        json: () => Promise.resolve(errorResponse)
      });

      await expect(loginUser(username, password)).rejects.toThrow(
        "Invalid credentials"
      );
    });

    test("should throw error when username is missing", async () => {
      const username = "";
      const password = "password123";

      const errorResponse = { error: "Username and password required" };

      mockFetch.mockResolvedValueOnce({
        ok: false,
        status: 400,
        json: () => Promise.resolve(errorResponse)
      });

      await expect(loginUser(username, password)).rejects.toThrow(
        "Username and password required"
      );
    });

    test("should handle server errors", async () => {
      const username = "testuser";
      const password = "password123";

      mockFetch.mockResolvedValueOnce({
        ok: false,
        status: 500,
        json: () => Promise.resolve({ error: "Login failed" })
      });

      await expect(loginUser(username, password)).rejects.toThrow(
        "Login failed"
      );
    });
  });

  describe("loginWithGoogle", () => {
    test("should successfully login with Google", async () => {
      const tokenId = "google-token-123";

      const mockResponse = {
        message: "Google login successful",
        user: {
          id: 1,
          username: "johndoe",
          email: "john@example.com",
          firstname: "John",
          lastname: "Doe",
          region: "Cape Town"
        },
        token: "jwt-token-456"
      };

      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: () => Promise.resolve(mockResponse)
      });

      const result = await loginWithGoogle(tokenId);

      expect(mockFetch).toHaveBeenCalledWith(`${API_BASE_URL}/auth/google`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ tokenId })
      });
      expect(result).toEqual(mockResponse);
    });

    test("should throw error when Google token is invalid", async () => {
      const tokenId = "invalid-token";

      const errorResponse = { error: "Invalid Google token" };

      mockFetch.mockResolvedValueOnce({
        ok: false,
        status: 400,
        json: () => Promise.resolve(errorResponse)
      });

      await expect(loginWithGoogle(tokenId)).rejects.toThrow(
        "Invalid Google token"
      );
    });

    test("should handle Google login failure", async () => {
      const tokenId = "google-token";

      mockFetch.mockResolvedValueOnce({
        ok: false,
        status: 500,
        json: () => Promise.resolve({ error: "Google login failed" })
      });

      await expect(loginWithGoogle(tokenId)).rejects.toThrow(
        "Google login failed"
      );
    });
  });
});