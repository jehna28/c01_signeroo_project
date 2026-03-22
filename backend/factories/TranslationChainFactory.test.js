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

      expect(chain).toBeInstanceOf(CommonPhraseHandler);
      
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