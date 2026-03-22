import { describe, expect, test, vi, beforeEach } from "vitest";
import VideoFetchHandler from "./VideoFetchHandler.js";
import { NotFoundError } from "../errors/AppErrors.js";

describe("VideoFetchHandler", () => {
  let handler;
  let mockGlossVideoService;

  beforeEach(() => {
    mockGlossVideoService = {
      fetchGlossVideo: vi.fn(),
      fetchGlossVideos: vi.fn(),
    };
    handler = new VideoFetchHandler(mockGlossVideoService);
  });

  describe("process", () => {
    test("should fetch video for single gloss and complete chain", async () => {
      const request = {
        text: "Hello",
        glossSequence: ["HELLO"],
        language: "SASL",
      };
      const mockVideoUrl = "https://storage.supabase.co/hello.webm";

      mockGlossVideoService.fetchGlossVideo.mockResolvedValue(mockVideoUrl);

      const result = await handler.process(request);

      expect(mockGlossVideoService.fetchGlossVideo).toHaveBeenCalledWith("HELLO", "SASL");
      expect(result).toEqual({
        text: "Hello",
        glossSequence: ["HELLO"],
        language: "SASL",
        videoUrl: mockVideoUrl,
        completed: true,
        handledBy: "VideoFetchHandler",
      });
    });

    test("should fetch videos for multiple glosses and pass to stitcher", async () => {
      const request = {
        text: "I am hungry",
        glossSequence: ["ME", "HUNGRY"],
        language: "SASL",
      };
      const mockVideoUrls = [
        "https://storage.supabase.co/me.webm",
        "https://storage.supabase.co/hungry.webm",
      ];

      mockGlossVideoService.fetchGlossVideos.mockResolvedValue(mockVideoUrls);

      const result = await handler.process(request);

      expect(mockGlossVideoService.fetchGlossVideos).toHaveBeenCalledWith(["ME", "HUNGRY"], "SASL");
      expect(result).toEqual({
        text: "I am hungry",
        glossSequence: ["ME", "HUNGRY"],
        language: "SASL",
        videoSegments: mockVideoUrls,
      });
      expect(result.completed).toBeUndefined();
    });

    test("should handle missing gloss sequence", async () => {
      const request = {
        text: "Hello",
        language: "SASL",
        glossSequence: [],
      };

      const result = await handler.process(request);

      expect(result).toEqual({
        text: "Hello",
        language: "SASL",
        glossSequence: [],
        error: "No gloss sequence available",
        completed: true,
      });
    });

    test("should handle missing gloss video for single gloss", async () => {
      const request = {
        text: "Unknown",
        glossSequence: ["UNKNOWN"],
        language: "SASL",
      };

      mockGlossVideoService.fetchGlossVideo.mockRejectedValue(
        new NotFoundError("Video not found for gloss: UNKNOWN")
      );

      const result = await handler.process(request);

      expect(result).toEqual({
        text: "Unknown",
        glossSequence: ["UNKNOWN"],
        language: "SASL",
        error: "Video not found for gloss: UNKNOWN",
        completed: true,
      });
    });

    test("should handle missing videos for multiple glosses", async () => {
      const request = {
        text: "Missing signs",
        glossSequence: ["SIGN1", "SIGN2"],
        language: "SASL",
      };

      mockGlossVideoService.fetchGlossVideos.mockRejectedValue(
        new NotFoundError("No translation found for the following gloss(es): SIGN2")
      );

      const result = await handler.process(request);

      expect(result).toEqual({
        text: "Missing signs",
        glossSequence: ["SIGN1", "SIGN2"],
        language: "SASL",
        error: "No translation found for the following gloss(es): SIGN2",
        completed: true,
      });
    });

    test("should use default language if not specified", async () => {
      const request = {
        text: "Hello",
        glossSequence: ["HELLO"],
      };
      const mockVideoUrl = "https://storage.supabase.co/hello.webm";

      mockGlossVideoService.fetchGlossVideo.mockResolvedValue(mockVideoUrl);

      await handler.process(request);

      expect(mockGlossVideoService.fetchGlossVideo).toHaveBeenCalledWith("HELLO", "SASL");
    });
  });
});