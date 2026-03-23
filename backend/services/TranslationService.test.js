import { beforeEach, describe, expect, test, vi } from "vitest";
import TranslationService from "./TranslationService.js";

describe("TranslationService", () => {
	let translationChain;
	let service;

	beforeEach(() => {
		translationChain = {
			handle: vi.fn()
		};
		service = new TranslationService(translationChain);

		vi.spyOn(console, "log").mockImplementation(() => {});
		vi.spyOn(console, "error").mockImplementation(() => {});
	});

	test("builds request object and returns formatted successful response", async () => {
		translationChain.handle.mockResolvedValue({
			glossSequence: ["HELLO", "YOU"],
			videoUrl: "https://video.test/hello.mp4",
			handledBy: "VideoStitchHandler"
		});

		const result = await service.translatePhrase("Hello you", "happy", "SASL");

		expect(translationChain.handle).toHaveBeenCalledTimes(1);
		const requestArg = translationChain.handle.mock.calls[0][0];

		expect(requestArg).toMatchObject({
			text: "Hello you",
			emotion: "happy",
			language: "SASL",
			completed: false
		});
		expect(typeof requestArg.timestamp).toBe("string");
		expect(Number.isNaN(Date.parse(requestArg.timestamp))).toBe(false);

		expect(result).toEqual({
			gloss: ["HELLO", "YOU"],
			videoUrl: "https://video.test/hello.mp4",
			handledBy: "VideoStitchHandler"
		});
	});

	test("returns gloss only when optional fields are absent", async () => {
		translationChain.handle.mockResolvedValue({
			glossSequence: ["PLEASE", "HELP"]
		});

		const result = await service.translatePhrase("Please help", "", "SASL");

		expect(result).toEqual({
			gloss: ["PLEASE", "HELP"]
		});
	});

	test("includes chain error in response and logs it", async () => {
		translationChain.handle.mockResolvedValue({
			glossSequence: ["HELLO"],
			error: "No matching gloss video"
		});

		const result = await service.translatePhrase("Hello", "", "SASL");

		expect(result).toEqual({
			gloss: ["HELLO"],
			error: "No matching gloss video"
		});
		expect(console.error).toHaveBeenCalledWith("Translation error:", "No matching gloss video");
	});

	test("rethrows chain failures", async () => {
		const chainError = new Error("chain failed");
		translationChain.handle.mockRejectedValue(chainError);

		await expect(service.translatePhrase("Hello", "", "SASL")).rejects.toThrow("chain failed");
		expect(console.error).toHaveBeenCalledWith("Translation chain failed:", chainError);
	});
});
