import { describe, expect, test, vi, beforeEach } from "vitest";
import TranslationChainFactory from "../factories/TranslationChainFactory.js";
import { NotFoundError } from "../errors/AppErrors.js";

describe("Translation Chain Integration", () => {
  let mockCommonPhraseRepository;
  let mockOpenRouterService;
  let mockGlossVideoService;
  let mockStitchVideoService;
  let chain;

  beforeEach(() => {
    mockCommonPhraseRepository = {
      getCommonPhrase: vi.fn(),
      getVideoUrl: vi.fn(),
    };

    mockOpenRouterService = {
      sendPrompt: vi.fn(),
    };

    mockGlossVideoService = {
      fetchGlossVideo: vi.fn(),
      fetchGlossVideos: vi.fn(),
      uploadTranslationVideo: vi.fn(),
    };

    mockStitchVideoService = {
      merge: vi.fn(),
    };

    chain = TranslationChainFactory.createChain(
      mockCommonPhraseRepository,
      mockOpenRouterService,
      mockGlossVideoService,
      mockStitchVideoService
    );
  });

  test("should handle common phrase directly without LLM or stitching", async () => {
    const request = {
      text: "Hello",
      language: "SASL",
      completed: false,
    };

    const mockPhrase = {
      phrase: "Hello",
      videoUrl: "hello.webm",
    };
    const mockVideoUrl = "https://storage.supabase.co/hello.webm";

    mockCommonPhraseRepository.getCommonPhrase.mockResolvedValue(mockPhrase);
    mockCommonPhraseRepository.getVideoUrl.mockReturnValue(mockVideoUrl);

    const result = await chain.handle(request);

    expect(mockOpenRouterService.sendPrompt).not.toHaveBeenCalled();
    expect(mockGlossVideoService.fetchGlossVideo).not.toHaveBeenCalled();
    expect(mockStitchVideoService.merge).not.toHaveBeenCalled();
    
    expect(result.videoUrl).toBe(mockVideoUrl);
    expect(result.handledBy).toBe("CommonPhraseHandler");
  });

  test("should handle single gloss through full chain", async () => {
    const request = {
      text: "Hungry",
      language: "SASL",
      completed: false,
    };

    mockCommonPhraseRepository.getCommonPhrase.mockResolvedValue(null);
    mockOpenRouterService.sendPrompt.mockResolvedValue("HUNGRY");

    const mockVideoUrl = "https://storage.supabase.co/hungry.webm";
    mockGlossVideoService.fetchGlossVideo.mockResolvedValue(mockVideoUrl);

    const result = await chain.handle(request);

    expect(mockOpenRouterService.sendPrompt).toHaveBeenCalledWith("Hungry");
    expect(mockGlossVideoService.fetchGlossVideo).toHaveBeenCalledWith("HUNGRY", "SASL");
    expect(mockStitchVideoService.merge).not.toHaveBeenCalled();
    
    expect(result.videoUrl).toBe(mockVideoUrl);
    expect(result.glossSequence).toEqual(["HUNGRY"]);
  });

  test("should handle multiple glosses with stitching", async () => {
    const request = {
      text: "I am hungry",
      language: "SASL",
      completed: false,
    };

    mockCommonPhraseRepository.getCommonPhrase.mockResolvedValue(null);
    mockOpenRouterService.sendPrompt.mockResolvedValue("ME HUNGRY");

    const mockVideoUrls = [
      "https://storage.supabase.co/me.webm",
      "https://storage.supabase.co/hungry.webm",
    ];
    mockGlossVideoService.fetchGlossVideos.mockResolvedValue(mockVideoUrls);

    const mockFileName = "merged_1234567890";
    const mockVideoBuffer = Buffer.from("merged video");
    const mockMergedUrl = "https://storage.supabase.co/merged_1234567890.mp4";
    mockStitchVideoService.merge.mockResolvedValue([mockFileName, mockVideoBuffer]);
    mockGlossVideoService.uploadTranslationVideo.mockResolvedValue(mockMergedUrl);

    const result = await chain.handle(request);

    expect(mockOpenRouterService.sendPrompt).toHaveBeenCalledWith("I am hungry");
    expect(mockGlossVideoService.fetchGlossVideos).toHaveBeenCalledWith(["ME", "HUNGRY"], "SASL");
    expect(mockStitchVideoService.merge).toHaveBeenCalledWith(mockVideoUrls);
    
    expect(result.videoUrl).toBe(mockMergedUrl);
    expect(result.glossSequence).toEqual(["ME", "HUNGRY"]);
  });

  test("should handle LLM failure gracefully", async () => {
    const request = {
      text: "Complex message",
      language: "SASL",
      completed: false,
    };

    mockCommonPhraseRepository.getCommonPhrase.mockResolvedValue(null);
    mockOpenRouterService.sendPrompt.mockRejectedValue(new Error("LLM service down"));

    const result = await chain.handle(request);

    expect(result.error).toBe("Failed to generate gloss");
  });

  test("should handle missing video for single gloss", async () => {
    const request = {
      text: "Unknown",
      language: "SASL",
      completed: false,
    };

    mockCommonPhraseRepository.getCommonPhrase.mockResolvedValue(null);
    mockOpenRouterService.sendPrompt.mockResolvedValue("UNKNOWN");
    
    mockGlossVideoService.fetchGlossVideo.mockRejectedValue(
      new NotFoundError("Video not found for gloss: UNKNOWN")
    );

    const result = await chain.handle(request);

    expect(result.error).toContain("Video not found for gloss: UNKNOWN");
  });

  test("should handle missing videos for multiple glosses", async () => {
    const request = {
      text: "Missing signs",
      language: "SASL",
      completed: false,
    };

    mockCommonPhraseRepository.getCommonPhrase.mockResolvedValue(null);
    mockOpenRouterService.sendPrompt.mockResolvedValue("SIGN1 SIGN2");
    
    mockGlossVideoService.fetchGlossVideos.mockRejectedValue(
      new NotFoundError("No translation found for the following gloss(es): SIGN2")
    );

    const result = await chain.handle(request);

    expect(result.error).toContain("No translation found for the following gloss(es): SIGN2");
  });

  test("should preserve emotion through chain", async () => {
    const request = {
      text: "I am happy",
      emotion: "Happy",
      language: "SASL",
      completed: false,
    };

    mockCommonPhraseRepository.getCommonPhrase.mockResolvedValue(null);
    mockOpenRouterService.sendPrompt.mockResolvedValue("ME HAPPY");
    
    const mockVideoUrls = [
      "https://storage.supabase.co/me.webm",
      "https://storage.supabase.co/happy.webm",
    ];
    mockGlossVideoService.fetchGlossVideos.mockResolvedValue(mockVideoUrls);
    
    const mockFileName = "merged_1234567890";
    const mockVideoBuffer = Buffer.from("merged video");
    const mockMergedUrl = "https://storage.supabase.co/merged_1234567890.mp4";
    mockStitchVideoService.merge.mockResolvedValue([mockFileName, mockVideoBuffer]);
    mockGlossVideoService.uploadTranslationVideo.mockResolvedValue(mockMergedUrl);

    const result = await chain.handle(request);

    expect(result.videoUrl).toBe(mockMergedUrl);
    expect(result.glossSequence).toEqual(["ME", "HAPPY"]);
    expect(request.emotion).toBe("Happy");
  });
});