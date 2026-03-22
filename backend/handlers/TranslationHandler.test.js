import { describe, expect, test, vi, beforeEach } from "vitest";
import TranslationHandler from "./TranslationHandler.js";

// Create a concrete implementation for testing
class TestHandler extends TranslationHandler {
  async process(request) {
    return { ...request, processed: true };
  }
}

describe("TranslationHandler", () => {
  let handler;

  beforeEach(() => {
    handler = new TestHandler();
  });

  describe("constructor", () => {
    test("should initialize with nextHandler as null", () => {
      expect(handler.nextHandler).toBeNull();
    });
  });

  describe("setNext", () => {
    test("should set the next handler and return it", () => {
      const nextHandler = new TestHandler();
      const result = handler.setNext(nextHandler);

      expect(handler.nextHandler).toBe(nextHandler);
      expect(result).toBe(nextHandler);
    });
  });

  describe("handle", () => {
    test("should process request and return result when completed", async () => {
      const request = { text: "test" };
      const result = await handler.handle(request);

      expect(result).toEqual({ text: "test", processed: true });
    });

    test("should pass to next handler when not completed", async () => {
      // Create a handler that doesn't complete
      class NonCompletingHandler extends TranslationHandler {
        async process(request) {
          return { ...request, processed: false };
        }
      }

      const nextHandler = new TestHandler();
      const nonCompletingHandler = new NonCompletingHandler();
      nonCompletingHandler.setNext(nextHandler);

      const request = { text: "test" };
      const result = await nonCompletingHandler.handle(request);

      expect(result).toEqual({ text: "test", processed: true });
    });

    test("should handle chain with multiple handlers", async () => {
      class Handler1 extends TranslationHandler {
        async process(request) {
          return { ...request, step1: true };
        }
      }

      class Handler2 extends TranslationHandler {
        async process(request) {
          return { ...request, step2: true };
        }
      }

      const handler1 = new Handler1();
      const handler2 = new Handler2();
      handler1.setNext(handler2);

      const request = { text: "test" };
      const result = await handler1.handle(request);

      expect(result).toEqual({ text: "test", step1: true, step2: true });
    });

    test("should return result if no next handler exists", async () => {
      class FinalHandler extends TranslationHandler {
        async process(request) {
          return { ...request, final: true };
        }
      }

      const finalHandler = new FinalHandler();
      const request = { text: "test" };
      const result = await finalHandler.handle(request);

      expect(result).toEqual({ text: "test", final: true });
    });

    test("should throw error if process is not implemented", async () => {
      class IncompleteHandler extends TranslationHandler {}
      const incompleteHandler = new IncompleteHandler();

      await expect(incompleteHandler.handle({})).rejects.toThrow(
        "process() method must be implemented by concrete handlers"
      );
    });
  });
});