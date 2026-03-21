import { describe, expect, test, vi, beforeEach } from "vitest";
import CommonPhraseHandler from "./CommonPhraseHandler.js";

describe("CommonPhraseHandler", () => {
  let handler;
  let mockRepository;

  beforeEach(() => {
    mockRepository = {
      getCommonPhrase: vi.fn(),
      getVideoUrl: vi.fn(),
    };
    handler = new CommonPhraseHandler(mockRepository);
  });

  describe("process", () => {
    test("should return video URL when common phrase found", async () => {
      const request = { text: "Hello", language: "SASL" };
      const mockPhrase = {
        phrase: "Hello",
        videoUrl: "hello.webm",
      };
      const mockVideoUrl = "https://storage.supabase.co/hello.webm";

      mockRepository.getCommonPhrase.mockResolvedValue(mockPhrase);
      mockRepository.getVideoUrl.mockReturnValue(mockVideoUrl);

      const result = await handler.process(request);

      expect(mockRepository.getCommonPhrase).toHaveBeenCalledWith("Hello");
      expect(mockRepository.getVideoUrl).toHaveBeenCalledWith("hello.webm");
      expect(result).toEqual({
        text: "Hello",
        language: "SASL",
        videoUrl: mockVideoUrl,
        completed: true,
        handledBy: "CommonPhraseHandler",
      });
    });

    test("should return original request when common phrase not found", async () => {
      const request = { text: "Custom message", language: "SASL" };

      mockRepository.getCommonPhrase.mockResolvedValue(null);

      const result = await handler.process(request);

      expect(mockRepository.getCommonPhrase).toHaveBeenCalledWith("Custom message");
      expect(mockRepository.getVideoUrl).not.toHaveBeenCalled();
      expect(result).toEqual(request);
      expect(result.completed).toBeUndefined();
    });

    test("should handle case-insensitive phrase matching", async () => {
      const request = { text: "HELLO", language: "SASL" };
      const mockPhrase = {
        phrase: "hello",
        videoUrl: "hello.webm",
      };
      const mockVideoUrl = "https://storage.supabase.co/hello.webm";

      mockRepository.getCommonPhrase.mockResolvedValue(mockPhrase);
      mockRepository.getVideoUrl.mockReturnValue(mockVideoUrl);

      await handler.process(request);

      expect(mockRepository.getCommonPhrase).toHaveBeenCalledWith("HELLO");
    });

    test("should handle trimmed text", async () => {
      const request = { text: "  Hello  ", language: "SASL" };
      const mockPhrase = {
        phrase: "Hello",
        videoUrl: "hello.webm",
      };

      mockRepository.getCommonPhrase.mockResolvedValue(mockPhrase);
      mockRepository.getVideoUrl.mockReturnValue("https://storage.supabase.co/hello.webm");

      await handler.process(request);

      expect(mockRepository.getCommonPhrase).toHaveBeenCalledWith("  Hello  ");
    });

    test("should include language in request", async () => {
      const request = { text: "Thank you", language: "SASL" };
      const mockPhrase = {
        phrase: "Thank you",
        videoUrl: "thankyou.webm",
      };

      mockRepository.getCommonPhrase.mockResolvedValue(mockPhrase);
      mockRepository.getVideoUrl.mockReturnValue("https://storage.supabase.co/thankyou.webm");

      const result = await handler.process(request);

      expect(result.language).toBe("SASL");
    });
  });
});