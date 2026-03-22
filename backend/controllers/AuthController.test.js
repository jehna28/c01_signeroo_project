import { describe, expect, test, vi, beforeEach, afterEach } from "vitest";
import AuthController from "./AuthController.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import supabase from "../supabase.js";

// Mock dependencies
vi.mock("bcrypt");
vi.mock("jsonwebtoken");
vi.mock("../supabase.js", () => ({
  default: {
    from: vi.fn().mockReturnThis(),
    select: vi.fn().mockReturnThis(),
    eq: vi.fn().mockReturnThis(),
    maybeSingle: vi.fn(),
    single: vi.fn(),
    insert: vi.fn().mockReturnThis(),
  }
}));

// Mock node-fetch
vi.mock("node-fetch", () => ({
  default: vi.fn()
}));

// Helper to create mock response objects
const createMockRes = () => {
  const res = {};
  res.status = vi.fn().mockReturnValue(res);
  res.json = vi.fn().mockReturnValue(res);
  return res;
};

describe("AuthController", () => {
  let mockSupabase;
  let originalEnv;
  let fetch;

  beforeEach(async () => {
    // Clear all mocks
    vi.clearAllMocks();
    
    // Set environment variable for tests
    process.env.JWT_SECRET = "test-secret-key-123";
    
    // Store original env for cleanup
    originalEnv = process.env.JWT_SECRET;
    
    // Setup mock supabase chain
    mockSupabase = supabase;
    
    // Import fetch mock dynamically
    const fetchModule = await import("node-fetch");
    fetch = fetchModule.default;
  });

  afterEach(() => {
    // Restore original env
    process.env.JWT_SECRET = originalEnv;
    vi.clearAllMocks();
  });

  describe("register", () => {
    test("should return 400 if required fields are missing", async () => {
      const req = {
        body: {
          username: "testuser",
          // missing password, email, etc.
        }
      };
      const res = createMockRes();

      await AuthController.register(req, res);

      expect(res.status).toHaveBeenCalledWith(400);
      expect(res.json).toHaveBeenCalledWith({
        error: "All fields are required"
      });
    });

    test("should return 409 if username already exists", async () => {
      const req = {
        body: {
          username: "existinguser",
          password: "password123",
          email: "test@example.com",
          firstname: "John",
          lastname: "Doe",
          region: "Cape Town"
        }
      };
      const res = createMockRes();

      // Mock username exists
      mockSupabase.from().select().eq().maybeSingle.mockResolvedValueOnce({
        data: { id: 1, username: "existinguser" }
      });

      await AuthController.register(req, res);

      expect(res.status).toHaveBeenCalledWith(409);
      expect(res.json).toHaveBeenCalledWith({
        error: "Username already exists"
      });
    });

    test("should return 409 if email already exists", async () => {
      const req = {
        body: {
          username: "newuser",
          password: "password123",
          email: "existing@example.com",
          firstname: "John",
          lastname: "Doe",
          region: "Cape Town"
        }
      };
      const res = createMockRes();

      // Mock username not exists, but email exists
      mockSupabase.from().select().eq().maybeSingle
        .mockResolvedValueOnce({ data: null }) // username check
        .mockResolvedValueOnce({ data: { id: 1, email: "existing@example.com" } }); // email check

      await AuthController.register(req, res);

      expect(res.status).toHaveBeenCalledWith(409);
      expect(res.json).toHaveBeenCalledWith({
        error: "Email already registered"
      });
    });

    test("should successfully register a new user", async () => {
      const req = {
        body: {
          username: "newuser",
          password: "password123",
          email: "new@example.com",
          firstname: "John",
          lastname: "Doe",
          region: "Cape Town"
        }
      };
      const res = createMockRes();
      const hashedPassword = "hashedPassword123";
      const mockUser = {
        id: 1,
        username: "newuser",
        email: "new@example.com",
        firstname: "John",
        lastname: "Doe",
        region: "Cape Town"
      };
      const mockToken = "jwt-token-123";

      // Mock username and email not exists
      mockSupabase.from().select().eq().maybeSingle
        .mockResolvedValueOnce({ data: null }) // username check
        .mockResolvedValueOnce({ data: null }); // email check

      // Mock bcrypt hash
      bcrypt.hash.mockResolvedValueOnce(hashedPassword);

      // Mock supabase insert
      mockSupabase.from().insert().select().single.mockResolvedValueOnce({
        data: mockUser,
        error: null
      });

      // Mock JWT sign
      jwt.sign.mockReturnValueOnce(mockToken);

      await AuthController.register(req, res);

      expect(bcrypt.hash).toHaveBeenCalledWith("password123", 10);
      expect(mockSupabase.from().insert).toHaveBeenCalledWith({
        username: "newuser",
        password: hashedPassword,
        email: "new@example.com",
        firstname: "John",
        lastname: "Doe",
        region: "Cape Town",
        auth_provider: "local"
      });
      
      // Fix: Check that jwt.sign was called with the correct arguments
      expect(jwt.sign).toHaveBeenCalled();
      const signCallArgs = jwt.sign.mock.calls[0];
      expect(signCallArgs[0]).toEqual({ id: 1, username: "newuser" });
      expect(signCallArgs[1]).toBe("test-secret-key-123");
      expect(signCallArgs[2]).toEqual({ expiresIn: "24h" });
      
      expect(res.status).toHaveBeenCalledWith(201);
      expect(res.json).toHaveBeenCalledWith({
        user: mockUser,
        token: mockToken
      });
    });

    test("should return 500 if database error occurs", async () => {
      const req = {
        body: {
          username: "newuser",
          password: "password123",
          email: "new@example.com",
          firstname: "John",
          lastname: "Doe",
          region: "Cape Town"
        }
      };
      const res = createMockRes();

      // Mock username and email not exists
      mockSupabase.from().select().eq().maybeSingle
        .mockResolvedValueOnce({ data: null })
        .mockResolvedValueOnce({ data: null });

      bcrypt.hash.mockResolvedValueOnce("hashedPassword");
      
      // Mock database error
      mockSupabase.from().insert().select().single.mockResolvedValueOnce({
        data: null,
        error: new Error("Database error")
      });

      await AuthController.register(req, res);

      expect(res.status).toHaveBeenCalledWith(500);
      expect(res.json).toHaveBeenCalledWith({
        error: "Registration failed"
      });
    });
  });

  describe("login", () => {
    test("should return 400 if username or password missing", async () => {
      const req = {
        body: {
          username: "testuser"
          // missing password
        }
      };
      const res = createMockRes();

      await AuthController.login(req, res);

      expect(res.status).toHaveBeenCalledWith(400);
      expect(res.json).toHaveBeenCalledWith({
        error: "Username and password required"
      });
    });

    test("should return 401 if user not found", async () => {
      const req = {
        body: {
          username: "nonexistent",
          password: "password123"
        }
      };
      const res = createMockRes();

      mockSupabase.from().select().eq().single.mockResolvedValueOnce({
        data: null
      });

      await AuthController.login(req, res);

      expect(res.status).toHaveBeenCalledWith(401);
      expect(res.json).toHaveBeenCalledWith({
        error: "Invalid credentials"
      });
    });

    test("should return 401 if user uses Google auth", async () => {
      const req = {
        body: {
          username: "googleuser",
          password: "password123"
        }
      };
      const res = createMockRes();
      const mockUser = {
        id: 1,
        username: "googleuser",
        auth_provider: "google"
      };

      mockSupabase.from().select().eq().single.mockResolvedValueOnce({
        data: mockUser
      });

      await AuthController.login(req, res);

      expect(res.status).toHaveBeenCalledWith(401);
      expect(res.json).toHaveBeenCalledWith({
        error: "Invalid credentials"
      });
    });

    test("should return 401 if password is incorrect", async () => {
      const req = {
        body: {
          username: "testuser",
          password: "wrongpassword"
        }
      };
      const res = createMockRes();
      const mockUser = {
        id: 1,
        username: "testuser",
        password: "hashedPassword",
        auth_provider: "local",
        email: "test@example.com",
        firstname: "John",
        lastname: "Doe",
        region: "Cape Town"
      };

      mockSupabase.from().select().eq().single.mockResolvedValueOnce({
        data: mockUser
      });

      bcrypt.compare.mockResolvedValueOnce(false);

      await AuthController.login(req, res);

      expect(bcrypt.compare).toHaveBeenCalledWith("wrongpassword", "hashedPassword");
      expect(res.status).toHaveBeenCalledWith(401);
      expect(res.json).toHaveBeenCalledWith({
        error: "Invalid credentials"
      });
    });

    test("should successfully login with correct credentials", async () => {
      const req = {
        body: {
          username: "testuser",
          password: "correctpassword"
        }
      };
      const res = createMockRes();
      const mockUser = {
        id: 1,
        username: "testuser",
        password: "hashedPassword",
        auth_provider: "local",
        email: "test@example.com",
        firstname: "John",
        lastname: "Doe",
        region: "Cape Town"
      };
      const mockToken = "jwt-token-123";

      mockSupabase.from().select().eq().single.mockResolvedValueOnce({
        data: mockUser
      });

      bcrypt.compare.mockResolvedValueOnce(true);
      jwt.sign.mockReturnValueOnce(mockToken);

      await AuthController.login(req, res);

      expect(bcrypt.compare).toHaveBeenCalledWith("correctpassword", "hashedPassword");
      
      // Fix: Check that jwt.sign was called with the correct arguments
      expect(jwt.sign).toHaveBeenCalled();
      const signCallArgs = jwt.sign.mock.calls[0];
      expect(signCallArgs[0]).toEqual({ id: 1, username: "testuser" });
      expect(signCallArgs[1]).toBe("test-secret-key-123");
      expect(signCallArgs[2]).toEqual({ expiresIn: "24h" });
      
      expect(res.json).toHaveBeenCalledWith({
        user: {
          id: 1,
          username: "testuser",
          email: "test@example.com",
          firstname: "John",
          lastname: "Doe",
          region: "Cape Town"
        },
        token: mockToken
      });
    });
  });

  describe("googleLogin", () => {
    test("should return 400 if token missing", async () => {
      const req = {
        body: {}
      };
      const res = createMockRes();

      await AuthController.googleLogin(req, res);

      expect(res.status).toHaveBeenCalledWith(400);
      expect(res.json).toHaveBeenCalledWith({
        error: "Token is required"
      });
    });

    test("should return 400 if Google token invalid", async () => {
      const req = {
        body: { tokenId: "invalid-token" }
      };
      const res = createMockRes();

      fetch.mockResolvedValueOnce({
        json: () => Promise.resolve({ error: "Invalid token" })
      });

      await AuthController.googleLogin(req, res);

      expect(res.status).toHaveBeenCalledWith(400);
      expect(res.json).toHaveBeenCalledWith({
        error: "Invalid Google token"
      });
    });

    test("should create new user if Google user doesn't exist", async () => {
      const req = {
        body: { tokenId: "valid-google-token" }
      };
      const res = createMockRes();
      const googleUser = {
        email: "google@example.com",
        given_name: "Jane",
        family_name: "Smith",
        name: "Jane Smith"
      };
      const mockNewUser = {
        id: 2,
        username: "janesmith",
        email: "google@example.com",
        firstname: "Jane",
        lastname: "Smith",
        region: null,
        auth_provider: "google"
      };
      const mockToken = "jwt-token-456";

      // Mock Google token verification
      fetch.mockResolvedValueOnce({
        json: () => Promise.resolve(googleUser)
      });

      // Mock user not found
      mockSupabase.from().select().eq().maybeSingle.mockResolvedValueOnce({
        data: null
      });

      // Mock user creation
      mockSupabase.from().insert().select().single.mockResolvedValueOnce({
        data: mockNewUser,
        error: null
      });

      jwt.sign.mockReturnValueOnce(mockToken);

      await AuthController.googleLogin(req, res);

      expect(mockSupabase.from().insert).toHaveBeenCalledWith({
        username: "janesmith",
        email: "google@example.com",
        firstname: "Jane",
        lastname: "Smith",
        region: null,
        auth_provider: "google",
        password: null
      });
      expect(res.status).toHaveBeenCalledWith(200);
      expect(res.json).toHaveBeenCalledWith({
        message: "Google login successful",
        user: {
          id: 2,
          username: "janesmith",
          email: "google@example.com",
          firstname: "Jane",
          lastname: "Smith",
          region: null
        },
        token: mockToken
      });
    });

    test("should login existing Google user", async () => {
      const req = {
        body: { tokenId: "valid-google-token" }
      };
      const res = createMockRes();
      const googleUser = {
        email: "existing@example.com",
        given_name: "John",
        family_name: "Doe",
        name: "John Doe"
      };
      const existingUser = {
        id: 1,
        username: "johndoe",
        email: "existing@example.com",
        firstname: "John",
        lastname: "Doe",
        region: "Johannesburg",
        auth_provider: "google"
      };
      const mockToken = "jwt-token-789";

      fetch.mockResolvedValueOnce({
        json: () => Promise.resolve(googleUser)
      });

      mockSupabase.from().select().eq().maybeSingle.mockResolvedValueOnce({
        data: existingUser
      });

      jwt.sign.mockReturnValueOnce(mockToken);

      await AuthController.googleLogin(req, res);

      expect(mockSupabase.from().insert).not.toHaveBeenCalled();
      expect(res.status).toHaveBeenCalledWith(200);
      expect(res.json).toHaveBeenCalledWith({
        message: "Google login successful",
        user: {
          id: 1,
          username: "johndoe",
          email: "existing@example.com",
          firstname: "John",
          lastname: "Doe",
          region: "Johannesburg"
        },
        token: mockToken
      });
    });

    test("should handle Google login errors", async () => {
      const req = {
        body: { tokenId: "valid-token" }
      };
      const res = createMockRes();

      fetch.mockRejectedValueOnce(new Error("Network error"));

      await AuthController.googleLogin(req, res);

      expect(res.status).toHaveBeenCalledWith(500);
      expect(res.json).toHaveBeenCalledWith({
        error: "Google login failed"
      });
    });
  });
});