import { describe, expect, test, vi, beforeEach } from "vitest";
import GlossGenerationHandler from "./GlossGenerationHandler.js";

describe("GlossGenerationHandler", () => {
  let handler;
  let mockOpenRouterService;

  beforeEach(() => {
    mockOpenRouterService = {
      sendPrompt: vi.fn(),
    };
    handler = new GlossGenerationHandler(mockOpenRouterService);
  });

  describe("process", () => {
    test("should generate gloss sequence from text", async () => {
      const request = { text: "I am hungry", language: "SASL" };
      const mockGloss = "ME HUNGRY";
      
      mockOpenRouterService.sendPrompt.mockResolvedValue(mockGloss);

      const result = await handler.process(request);

      expect(mockOpenRouterService.sendPrompt).toHaveBeenCalledWith("I am hungry");
      expect(result).toEqual({
        text: "I am hungry",
        language: "SASL",
        glossSequence: ["ME", "HUNGRY"],
      });
    });

    test("should handle gloss with multiple words", async () => {
      const request = { text: "I went to the store yesterday", language: "SASL" };
      const mockGloss = "YESTERDAY STORE ME GO";
      
      mockOpenRouterService.sendPrompt.mockResolvedValue(mockGloss);

      const result = await handler.process(request);

      expect(result.glossSequence).toEqual(["YESTERDAY", "STORE", "ME", "GO"]);
    });

    test("should skip gloss generation if gloss already exists", async () => {
      const request = {
        text: "Test",
        language: "SASL",
        glossSequence: ["EXISTING", "GLOSS"],
      };

      const result = await handler.process(request);

      expect(mockOpenRouterService.sendPrompt).not.toHaveBeenCalled();
      expect(result.glossSequence).toEqual(["EXISTING", "GLOSS"]);
    });

    test("should handle LLM errors gracefully", async () => {
      const request = { text: "Complex message", language: "SASL" };
      
      mockOpenRouterService.sendPrompt.mockRejectedValue(new Error("LLM service unavailable"));

      const result = await handler.process(request);

      expect(result).toEqual({
        text: "Complex message",
        language: "SASL",
        error: "Failed to generate gloss",
        completed: true,
      });
    });

    test("should handle empty gloss response", async () => {
      const request = { text: "", language: "SASL" };
      
      mockOpenRouterService.sendPrompt.mockResolvedValue("");

      const result = await handler.process(request);

      expect(result.glossSequence).toEqual([""]);
    });

    test("should handle gloss with punctuation", async () => {
      const request = { text: "Hello, world!", language: "SASL" };
      const mockGloss = "HELLO WORLD";
      
      mockOpenRouterService.sendPrompt.mockResolvedValue(mockGloss);

      const result = await handler.process(request);

      expect(result.glossSequence).toEqual(["HELLO", "WORLD"]);
    });
  });
});