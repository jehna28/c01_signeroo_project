import { afterEach, describe, expect, test, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import TextInput from "./TextInput.jsx";
import { MemoryRouter } from "react-router-dom";
import * as translationService from "../services/translation.service";
import * as translationAPI from "../api/translation";

// mock API calls
vi.mock("../services/translation.service", () => ({
  getTranslation: vi.fn(),
}));

vi.mock("../api/translation", () => ({
  saveMsg: vi.fn(),
}));

describe("TextInput", () => {
  afterEach(() => {
    vi.clearAllMocks();
  });

  describe("Text Area", () => {
    test("renders with empty value when no generatedMsg is provided", async () => {
      render(
        <MemoryRouter>
          <TextInput token="test" generatedMsg="" />
        </MemoryRouter>,
      );
      const textArea = screen.getByRole("textbox");
      expect(textArea).toHaveValue("");
    });

    test("renders with initial value when generatedMsg is provided", async () => {
      render(
        <MemoryRouter>
          <TextInput token="test" generatedMsg="this is a mock message" />
        </MemoryRouter>,
      );
      const textArea = screen.getByRole("textbox");
      expect(textArea).toHaveValue("this is a mock message");
    });

    test("updates value when user types in textarea", async () => {
      const user = userEvent.setup();
      render(
        <MemoryRouter>
          <TextInput token="test" generatedMsg="original message" />
        </MemoryRouter>,
      );
      const textArea = screen.getByRole("textbox");
      await user.type(textArea, " is changed");
      expect(textArea).toHaveValue("original message is changed");
    });
  });

  describe("Emotions", () => {
    test("renders all emotion buttons", async () => {
      render(
        <MemoryRouter>
          <TextInput token="test" generatedMsg="hey" />
        </MemoryRouter>,
      );

      expect(screen.getByText("Happy")).toBeInTheDocument();
      expect(screen.getByText("Sad")).toBeInTheDocument();
      expect(screen.getByText("Angry")).toBeInTheDocument();
      expect(screen.getByText("Shock")).toBeInTheDocument();
      expect(screen.getByText("Love")).toBeInTheDocument();
      expect(screen.getByText("Confused")).toBeInTheDocument();
    });

    test("selects an emotion when clicked", async () => {
      const user = userEvent.setup();
      render(
        <MemoryRouter>
          <TextInput token="test" generatedMsg="" />
        </MemoryRouter>,
      );
      const happyButton = screen.getByRole("button", { name: "😀Happy" });
      await user.click(happyButton);
      expect(happyButton).toHaveClass("ring-3");
    });

    test("deselects an emotion when clicked", async () => {
      render(
        <MemoryRouter>
          <TextInput token="test" generatedMsg="" />
        </MemoryRouter>,
      );
      const user = userEvent.setup();
      const happyButton = screen.getByRole("button", { name: "😀Happy" });
      await user.click(happyButton);
      expect(happyButton).toHaveClass("ring-3");
      await user.click(happyButton);
      expect(happyButton).not.toHaveClass("ring-3");
    });

    test("switches selection when a different emotion is clicked", async () => {
      render(
        <MemoryRouter>
          <TextInput token="test" generatedMsg="" />
        </MemoryRouter>,
      );
      const user = userEvent.setup();
      const happyButton = screen.getByRole("button", { name: "😀Happy" });
      const sadButton = screen.getByRole("button", { name: "😢Sad" });
      await user.click(happyButton);
      expect(happyButton).toHaveClass("ring-3");
      expect(sadButton).not.toHaveClass("ring-3");
      await user.click(sadButton);
      expect(sadButton).toHaveClass("ring-3");
      expect(happyButton).not.toHaveClass("ring-3");
    });
  });

  describe("Submit", () => {
    test("calls handleSubmit when form is submitted", async () => {
      const user = userEvent.setup();
      // set up mock return values
      translationAPI.saveMsg.mockResolvedValueOnce({});
      translationService.getTranslation.mockResolvedValueOnce({
        gloss: "gloss",
        videoUrl: "url",
      });
      render(
        <MemoryRouter>
          <TextInput token="test" generatedMsg="" />
        </MemoryRouter>,
      );
      const textArea = screen.getByRole("textbox");
      await user.type(textArea, "hello there");
      const submitButton = screen.getAllByRole("button", {
        name: "Confirm Message and Convert to Sign Language!",
      })[0];
      await user.click(submitButton);
      expect(translationService.getTranslation).toHaveBeenCalledTimes(1);
      expect(translationService.getTranslation).toHaveBeenCalledWith(
        "hello there",
        "",
      );
      expect(translationAPI.saveMsg).toHaveBeenCalledTimes(1);
      expect(translationAPI.saveMsg).toHaveBeenCalledWith(
        "hello there",
        "gloss",
        "",
        "url",
        "test",
      );
      expect(textArea).toHaveValue("");
    });

    test("does not submit if textarea is empty", async () => {
      const user = userEvent.setup();
      render(
        <MemoryRouter>
          <TextInput token="test" generatedMsg="" />
        </MemoryRouter>,
      );
      const submitButton = screen.getAllByRole("button", {
        name: "Confirm Message and Convert to Sign Language!",
      })[0];
      await user.click(submitButton);
      expect(translationService.getTranslation).toHaveBeenCalledTimes(0);
      expect(translationAPI.saveMsg).toHaveBeenCalledTimes(0);
    });
  });
});
