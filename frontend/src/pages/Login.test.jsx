import { describe, expect, test, vi, beforeEach } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import Login from "./Login";
import * as authApi from "../api/auth";

// Mock the auth API
vi.mock("../api/auth", () => ({
  loginUser: vi.fn(),
  loginWithGoogle: vi.fn()
}));

// Mock Google Login component
vi.mock("@react-oauth/google", () => ({
  GoogleLogin: ({ onSuccess, onError }) => (
    <button
      data-testid="google-login"
      onClick={() => onSuccess({ credential: "google-token-123" })}
    >
      Google Login
    </button>
  )
}));

const renderWithRouter = (component) => {
  return render(<BrowserRouter>{component}</BrowserRouter>);
};

describe("Login Component", () => {
  const mockOnLoginSuccess = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
  });

  test("should render login form", () => {
    renderWithRouter(<Login onLoginSuccess={mockOnLoginSuccess} />);

    expect(screen.getByText("Login")).toBeInTheDocument();
    expect(screen.getByLabelText("Username")).toBeInTheDocument();
    expect(screen.getByLabelText("Password")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Login" })).toBeInTheDocument();
    expect(screen.getByText("Don't have an account?")).toBeInTheDocument();
    expect(screen.getByText("Register")).toBeInTheDocument();
  });

  test("should handle successful login", async () => {
    const mockUser = { id: 1, username: "testuser", email: "test@example.com" };
    const mockToken = "jwt-token-123";

    authApi.loginUser.mockResolvedValueOnce({
      user: mockUser,
      token: mockToken
    });

    renderWithRouter(<Login onLoginSuccess={mockOnLoginSuccess} />);

    fireEvent.change(screen.getByLabelText("Username"), {
      target: { value: "testuser" }
    });
    fireEvent.change(screen.getByLabelText("Password"), {
      target: { value: "password123" }
    });
    fireEvent.click(screen.getByRole("button", { name: "Login" }));

    await waitFor(() => {
      expect(authApi.loginUser).toHaveBeenCalledWith("testuser", "password123");
      expect(mockOnLoginSuccess).toHaveBeenCalledWith(mockUser, mockToken);
    });
  });

  test("should show error message on login failure", async () => {
    authApi.loginUser.mockRejectedValueOnce(new Error("Invalid credentials"));

    renderWithRouter(<Login onLoginSuccess={mockOnLoginSuccess} />);

    fireEvent.change(screen.getByLabelText("Username"), {
      target: { value: "wronguser" }
    });
    fireEvent.change(screen.getByLabelText("Password"), {
      target: { value: "wrongpass" }
    });
    fireEvent.click(screen.getByRole("button", { name: "Login" }));

    await waitFor(() => {
      expect(screen.getByText("Invalid credentials")).toBeInTheDocument();
    });
    expect(mockOnLoginSuccess).not.toHaveBeenCalled();
  });

  test("should disable login button while loading", async () => {
    // Delay the promise to keep loading state
    authApi.loginUser.mockImplementation(
      () => new Promise((resolve) => setTimeout(resolve, 100))
    );

    renderWithRouter(<Login onLoginSuccess={mockOnLoginSuccess} />);

    fireEvent.change(screen.getByLabelText("Username"), {
      target: { value: "testuser" }
    });
    fireEvent.change(screen.getByLabelText("Password"), {
      target: { value: "password123" }
    });
    fireEvent.click(screen.getByRole("button", { name: "Login" }));

    expect(screen.getByRole("button", { name: "Logging in..." })).toBeDisabled();

    await waitFor(() => {
      expect(screen.getByRole("button", { name: "Login" })).toBeEnabled();
    });
  });

  test("should handle Google login success", async () => {
    const mockUser = { id: 2, username: "googleuser", email: "google@example.com" };
    const mockToken = "jwt-token-456";

    authApi.loginWithGoogle.mockResolvedValueOnce({
      user: mockUser,
      token: mockToken
    });

    renderWithRouter(<Login onLoginSuccess={mockOnLoginSuccess} />);

    fireEvent.click(screen.getByTestId("google-login"));

    await waitFor(() => {
      expect(authApi.loginWithGoogle).toHaveBeenCalledWith("google-token-123");
      expect(mockOnLoginSuccess).toHaveBeenCalledWith(mockUser, mockToken);
    });
  });

  test("should handle Google login failure", async () => {
    authApi.loginWithGoogle.mockRejectedValueOnce(new Error("Google login failed"));

    renderWithRouter(<Login onLoginSuccess={mockOnLoginSuccess} />);

    fireEvent.click(screen.getByTestId("google-login"));

    await waitFor(() => {
      expect(screen.getByText("Google login failed")).toBeInTheDocument();
    });
    expect(mockOnLoginSuccess).not.toHaveBeenCalled();
  });
});