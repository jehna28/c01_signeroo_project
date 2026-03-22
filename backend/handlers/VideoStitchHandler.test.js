import { describe, expect, test, vi, beforeEach } from "vitest";
import VideoStitchHandler from "./VideoStitchHandler.js";

describe("VideoStitchHandler", () => {
  let handler;
  let mockStitchVideoService;
  let mockGlossVideoService;

  beforeEach(() => {
    mockStitchVideoService = {
      merge: vi.fn(),
    };
    mockGlossVideoService = {
      uploadTranslationVideo: vi.fn(),
    };
    handler = new VideoStitchHandler(mockStitchVideoService, mockGlossVideoService);
  });

  describe("process", () => {
    test("should stitch multiple videos and upload result", async () => {
      const request = {
        text: "I am hungry",
        glossSequence: ["ME", "HUNGRY"],
        videoSegments: ["url1.webm", "url2.webm"],
        language: "SASL",
      };
      const mockFileName = "merged_1234567890";
      const mockVideoBuffer = Buffer.from("mock video data");
      const mockVideoUrl = "https://storage.supabase.co/merged_1234567890.mp4";

      mockStitchVideoService.merge.mockResolvedValue([mockFileName, mockVideoBuffer]);
      mockGlossVideoService.uploadTranslationVideo.mockResolvedValue(mockVideoUrl);

      const result = await handler.process(request);

      expect(mockStitchVideoService.merge).toHaveBeenCalledWith(["url1.webm", "url2.webm"]);
      expect(mockGlossVideoService.uploadTranslationVideo).toHaveBeenCalledWith(
        mockFileName,
        mockVideoBuffer
      );
      expect(result).toEqual({
        text: "I am hungry",
        glossSequence: ["ME", "HUNGRY"],
        videoSegments: ["url1.webm", "url2.webm"],
        language: "SASL",
        videoUrl: mockVideoUrl,
        completed: true,
        handledBy: "VideoStitchHandler",
      });
    });

    test("should handle stitching with 3 or more videos", async () => {
      const request = {
        text: "Multiple signs",
        glossSequence: ["SIGN1", "SIGN2", "SIGN3"],
        videoSegments: ["url1.webm", "url2.webm", "url3.webm"],
      };
      const mockFileName = "merged_1234567890";
      const mockVideoBuffer = Buffer.from("mock video data");
      const mockVideoUrl = "https://storage.supabase.co/merged_1234567890.mp4";

      mockStitchVideoService.merge.mockResolvedValue([mockFileName, mockVideoBuffer]);
      mockGlossVideoService.uploadTranslationVideo.mockResolvedValue(mockVideoUrl);

      const result = await handler.process(request);

      expect(mockStitchVideoService.merge).toHaveBeenCalledWith([
        "url1.webm",
        "url2.webm",
        "url3.webm",
      ]);
      expect(result.videoUrl).toBe(mockVideoUrl);
      expect(result.completed).toBe(true);
    });

    test("should handle missing video segments", async () => {
      const request = {
        text: "No videos",
        glossSequence: ["SIGN"],
      };

      const result = await handler.process(request);

      expect(mockStitchVideoService.merge).not.toHaveBeenCalled();
      expect(result).toEqual({
        text: "No videos",
        glossSequence: ["SIGN"],
        error: "Need at least 2 video segments to stitch",
        completed: true,
      });
    });

    test("should handle single video segment", async () => {
      const request = {
        text: "One sign",
        glossSequence: ["SIGN"],
        videoSegments: ["url1.webm"],
      };

      const result = await handler.process(request);

      expect(mockStitchVideoService.merge).not.toHaveBeenCalled();
      expect(result).toEqual({
        text: "One sign",
        glossSequence: ["SIGN"],
        videoSegments: ["url1.webm"],
        error: "Need at least 2 video segments to stitch",
        completed: true,
      });
    });

    test("should handle stitching service failure", async () => {
      const request = {
        text: "Test",
        glossSequence: ["WORD1", "WORD2"],
        videoSegments: ["url1.webm", "url2.webm"],
      };

      mockStitchVideoService.merge.mockRejectedValue(new Error("FFmpeg error"));

      const result = await handler.process(request);

      expect(result).toEqual({
        text: "Test",
        glossSequence: ["WORD1", "WORD2"],
        videoSegments: ["url1.webm", "url2.webm"],
        error: "Failed to stitch videos",
        completed: true,
      });
    });

    test("should handle upload failure after stitching", async () => {
      const request = {
        text: "Test",
        glossSequence: ["WORD1", "WORD2"],
        videoSegments: ["url1.webm", "url2.webm"],
      };
      const mockFileName = "merged_1234567890";
      const mockVideoBuffer = Buffer.from("mock video data");

      mockStitchVideoService.merge.mockResolvedValue([mockFileName, mockVideoBuffer]);
      mockGlossVideoService.uploadTranslationVideo.mockRejectedValue(
        new Error("Upload failed")
      );

      const result = await handler.process(request);

      expect(result).toEqual({
        text: "Test",
        glossSequence: ["WORD1", "WORD2"],
        videoSegments: ["url1.webm", "url2.webm"],
        error: "Failed to stitch videos",
        completed: true,
      });
    });
  });
});