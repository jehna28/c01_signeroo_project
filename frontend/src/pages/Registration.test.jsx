import { describe, expect, test, vi, beforeEach } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import Registration from "./Registration";
import * as authApi from "../api/auth";

vi.mock("../api/auth", () => ({
  registerUser: vi.fn()
}));

const renderWithRouter = (component) => {
  return render(<BrowserRouter>{component}</BrowserRouter>);
};

describe("Registration Component", () => {
  const mockOnRegistrationSuccess = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
  });

  test("should render registration form", () => {
    renderWithRouter(
      <Registration onRegistrationSuccess={mockOnRegistrationSuccess} />
    );

    expect(screen.getByRole("heading", { name: "Register" })).toBeInTheDocument();
    expect(screen.getByLabelText("First Name")).toBeInTheDocument();
    expect(screen.getByLabelText("Last Name")).toBeInTheDocument();
    expect(screen.getByLabelText("Email")).toBeInTheDocument();
    expect(screen.getByLabelText("Region")).toBeInTheDocument();
    expect(screen.getByLabelText("Username")).toBeInTheDocument();
    expect(screen.getByLabelText("Password")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Register" })).toBeInTheDocument();
  });

  test("should successfully register a new user", async () => {
    const mockUser = {
      id: 1,
      username: "newuser",
      email: "new@example.com",
      firstname: "John",
      lastname: "Doe",
      region: "Cape Town"
    };
    const mockToken = "jwt-token-789";

    authApi.registerUser.mockResolvedValueOnce({
      user: mockUser,
      token: mockToken
    });

    renderWithRouter(
      <Registration onRegistrationSuccess={mockOnRegistrationSuccess} />
    );

    fireEvent.change(screen.getByLabelText("First Name"), {
      target: { value: "John" }
    });
    fireEvent.change(screen.getByLabelText("Last Name"), {
      target: { value: "Doe" }
    });
    fireEvent.change(screen.getByLabelText("Email"), {
      target: { value: "new@example.com" }
    });
    fireEvent.change(screen.getByLabelText("Region"), {
      target: { value: "Cape Town" }
    });
    fireEvent.change(screen.getByLabelText("Username"), {
      target: { value: "newuser" }
    });
    fireEvent.change(screen.getByLabelText("Password"), {
      target: { value: "password123" }
    });
    fireEvent.click(screen.getByRole("button", { name: "Register" }));

    await waitFor(() => {
      expect(authApi.registerUser).toHaveBeenCalledWith({
        firstname: "John",
        lastname: "Doe",
        email: "new@example.com",
        region: "Cape Town",
        username: "newuser",
        password: "password123"
      });
      expect(mockOnRegistrationSuccess).toHaveBeenCalledWith(mockUser, mockToken);
    });
  });

  test("should show error when username already exists", async () => {
    authApi.registerUser.mockRejectedValueOnce(new Error("Username already exists"));

    renderWithRouter(
      <Registration onRegistrationSuccess={mockOnRegistrationSuccess} />
    );

    fireEvent.change(screen.getByLabelText("First Name"), {
      target: { value: "John" }
    });
    fireEvent.change(screen.getByLabelText("Last Name"), {
      target: { value: "Doe" }
    });
    fireEvent.change(screen.getByLabelText("Email"), {
      target: { value: "new@example.com" }
    });
    fireEvent.change(screen.getByLabelText("Region"), {
      target: { value: "Cape Town" }
    });
    fireEvent.change(screen.getByLabelText("Username"), {
      target: { value: "existinguser" }
    });
    fireEvent.change(screen.getByLabelText("Password"), {
      target: { value: "password123" }
    });
    fireEvent.click(screen.getByRole("button", { name: "Register" }));

    await waitFor(() => {
      expect(screen.getByText("Username already exists")).toBeInTheDocument();
    });
    expect(mockOnRegistrationSuccess).not.toHaveBeenCalled();
  });

  test("should show error when email already registered", async () => {
    authApi.registerUser.mockRejectedValueOnce(
      new Error("Email already registered")
    );

    renderWithRouter(
      <Registration onRegistrationSuccess={mockOnRegistrationSuccess} />
    );

    fireEvent.change(screen.getByLabelText("First Name"), {
      target: { value: "John" }
    });
    fireEvent.change(screen.getByLabelText("Last Name"), {
      target: { value: "Doe" }
    });
    fireEvent.change(screen.getByLabelText("Email"), {
      target: { value: "existing@example.com" }
    });
    fireEvent.change(screen.getByLabelText("Region"), {
      target: { value: "Cape Town" }
    });
    fireEvent.change(screen.getByLabelText("Username"), {
      target: { value: "newuser" }
    });
    fireEvent.change(screen.getByLabelText("Password"), {
      target: { value: "password123" }
    });
    fireEvent.click(screen.getByRole("button", { name: "Register" }));

    await waitFor(() => {
      expect(screen.getByText("Email already registered")).toBeInTheDocument();
    });
    expect(mockOnRegistrationSuccess).not.toHaveBeenCalled();
  });

  test("should show error when API returns missing fields error", async () => {
    authApi.registerUser.mockRejectedValueOnce(new Error("All fields are required"));

    renderWithRouter(
      <Registration onRegistrationSuccess={mockOnRegistrationSuccess} />
    );

    fireEvent.change(screen.getByLabelText("First Name"), {
      target: { value: "John" }
    });
    fireEvent.change(screen.getByLabelText("Last Name"), {
      target: { value: "Doe" }
    });
    fireEvent.change(screen.getByLabelText("Email"), {
      target: { value: "test@example.com" }
    });
    fireEvent.change(screen.getByLabelText("Region"), {
      target: { value: "Cape Town" }
    });
    fireEvent.change(screen.getByLabelText("Username"), {
      target: { value: "newuser" }
    });
    fireEvent.change(screen.getByLabelText("Password"), {
      target: { value: "password123" }
    });
    
    fireEvent.click(screen.getByRole("button", { name: "Register" }));

    await waitFor(() => {
      expect(screen.getByText("All fields are required")).toBeInTheDocument();
    });
  });

  test("should disable register button while loading", async () => {
    authApi.registerUser.mockImplementation(
      () => new Promise((resolve) => setTimeout(resolve, 100))
    );

    renderWithRouter(
      <Registration onRegistrationSuccess={mockOnRegistrationSuccess} />
    );

    fireEvent.change(screen.getByLabelText("First Name"), {
      target: { value: "John" }
    });
    fireEvent.change(screen.getByLabelText("Last Name"), {
      target: { value: "Doe" }
    });
    fireEvent.change(screen.getByLabelText("Email"), {
      target: { value: "new@example.com" }
    });
    fireEvent.change(screen.getByLabelText("Region"), {
      target: { value: "Cape Town" }
    });
    fireEvent.change(screen.getByLabelText("Username"), {
      target: { value: "newuser" }
    });
    fireEvent.change(screen.getByLabelText("Password"), {
      target: { value: "password123" }
    });
    fireEvent.click(screen.getByRole("button", { name: "Register" }));

    expect(screen.getByRole("button", { name: "Registering..." })).toBeDisabled();

    await waitFor(() => {
      expect(screen.getByRole("button", { name: "Register" })).toBeEnabled();
    });
  });
});