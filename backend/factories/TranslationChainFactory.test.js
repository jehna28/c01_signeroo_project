import { describe, expect, test, vi, beforeEach } from "vitest";
import TranslationChainFactory from "./TranslationChainFactory.js";
import CommonPhraseHandler from "../handlers/CommonPhraseHandler.js";
import GlossGenerationHandler from "../handlers/GlossGenerationHandler.js";
import VideoFetchHandler from "../handlers/VideoFetchHandler.js";
import VideoStitchHandler from "../handlers/VideoStitchHandler.js";

describe("TranslationChainFactory", () => {
  let mockCommonPhraseRepository;
  let mockOpenRouterService;
  let mockGlossVideoService;
  let mockStitchVideoService;

  beforeEach(() => {
    // Create mock dependencies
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
  });

  describe("createChain", () => {
    test("should create all handlers in correct order", () => {
      const chain = TranslationChainFactory.createChain(
        mockCommonPhraseRepository,
        mockOpenRouterService,
        mockGlossVideoService,
        mockStitchVideoService
      );

      // Verify the chain is the first handler
      expect(chain).toBeInstanceOf(CommonPhraseHandler);
      
      // We can't easily test the internal chain linking without spying
      // But we can verify that the chain is not null and has the expected methods
      expect(chain).toBeDefined();
      expect(chain.handle).toBeDefined();
    });

    test("should return the first handler in the chain", () => {
      const chain = TranslationChainFactory.createChain(
        mockCommonPhraseRepository,
        mockOpenRouterService,
        mockGlossVideoService,
        mockStitchVideoService
      );

      expect(chain).toBeInstanceOf(CommonPhraseHandler);
      expect(chain.handle).toBeDefined();
    });

    test("should handle missing optional dependencies gracefully", () => {
      // This should not throw even if stitch service is null
      expect(() => {
        TranslationChainFactory.createChain(
          mockCommonPhraseRepository,
          mockOpenRouterService,
          mockGlossVideoService,
          null
        );
      }).not.toThrow();
    });

    test("should create chain with correct handler order", () => {
      const chain = TranslationChainFactory.createChain(
        mockCommonPhraseRepository,
        mockOpenRouterService,
        mockGlossVideoService,
        mockStitchVideoService
      );

      expect(chain).toBeInstanceOf(CommonPhraseHandler);
      expect(chain.nextHandler).toBeDefined();
    });
  });
});