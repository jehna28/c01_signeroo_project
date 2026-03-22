import { beforeEach, describe, expect, test, vi } from "vitest";
import * as translationService from "./translation.service";
import { translateMsg } from "../api/translation";

vi.mock("../api/translation", () => ({
	translateMsg: vi.fn()
}));

describe("translation.service", () => {
	beforeEach(() => {
		vi.clearAllMocks();
	});

	const waitForHandler = async (video, handlerName) => {
		await vi.waitFor(() => {
			expect(typeof video[handlerName]).toBe("function");
		});
	};

	const buildMockVideo = () => ({
		onloadeddata: null,
		oncanplaythrough: null,
		onerror: null,
		preload: "",
		src: "",
		removeAttribute: vi.fn(),
		load: vi.fn()
	});

	describe("preloadVideo", () => {
		test("resolves immediately when url is empty", async () => {
			await expect(translationService.preloadVideo("")).resolves.toBeUndefined();
			await expect(translationService.preloadVideo(null)).resolves.toBeUndefined();
		});

		test("resolves when onloadeddata fires", async () => {
			const mockVideo = {
				onloadeddata: null,
				oncanplaythrough: null,
				onerror: null,
				preload: "",
				src: "",
				removeAttribute: vi.fn(),
				load: vi.fn()
			};

			const createElementSpy = vi
				.spyOn(document, "createElement")
				.mockReturnValue(mockVideo);

			const preloadPromise = translationService.preloadVideo("https://video.test/demo.mp4");

			expect(mockVideo.preload).toBe("auto");
			expect(mockVideo.src).toBe("https://video.test/demo.mp4");

			mockVideo.onloadeddata();
			await expect(preloadPromise).resolves.toBeUndefined();

			expect(mockVideo.removeAttribute).toHaveBeenCalledWith("src");
			expect(mockVideo.load).toHaveBeenCalled();

			createElementSpy.mockRestore();
		});

		test("resolves when oncanplaythrough fires", async () => {
			const mockVideo = {
				onloadeddata: null,
				oncanplaythrough: null,
				onerror: null,
				preload: "",
				src: "",
				removeAttribute: vi.fn(),
				load: vi.fn()
			};

			const createElementSpy = vi
				.spyOn(document, "createElement")
				.mockReturnValue(mockVideo);

			const preloadPromise = translationService.preloadVideo("https://video.test/demo.mp4");
			mockVideo.oncanplaythrough();

			await expect(preloadPromise).resolves.toBeUndefined();
			createElementSpy.mockRestore();
		});

		test("rejects when video load fails", async () => {
			const mockVideo = {
				onloadeddata: null,
				oncanplaythrough: null,
				onerror: null,
				preload: "",
				src: "",
				removeAttribute: vi.fn(),
				load: vi.fn()
			};

			const createElementSpy = vi
				.spyOn(document, "createElement")
				.mockReturnValue(mockVideo);

			const preloadPromise = translationService.preloadVideo("https://video.test/broken.mp4");
			mockVideo.onerror();

			await expect(preloadPromise).rejects.toThrow("Failed to load video");

			expect(mockVideo.removeAttribute).toHaveBeenCalledWith("src");
			expect(mockVideo.load).toHaveBeenCalled();

			createElementSpy.mockRestore();
		});
	});

	describe("getTranslation", () => {
		test("calls API with text and emotion, preloads video, and returns response", async () => {
			const mockResponse = {
				gloss: ["HELLO"],
				videoUrl: "https://video.test/translated.mp4"
			};
			const mockVideo = buildMockVideo();

			translateMsg.mockResolvedValue(mockResponse);
			const createElementSpy = vi
				.spyOn(document, "createElement")
				.mockReturnValue(mockVideo);

			const translationPromise = translationService.getTranslation("Hello", "happy");
			await waitForHandler(mockVideo, "onloadeddata");
			mockVideo.onloadeddata();
			const result = await translationPromise;

			expect(translateMsg).toHaveBeenCalledWith("Hello", "happy");
			expect(result).toEqual(mockResponse);

			createElementSpy.mockRestore();
		});

		test("uses default empty emotion when none is provided", async () => {
			const mockResponse = { videoUrl: "https://video.test/translated.mp4" };
			const mockVideo = buildMockVideo();

			translateMsg.mockResolvedValue(mockResponse);
			const createElementSpy = vi
				.spyOn(document, "createElement")
				.mockReturnValue(mockVideo);

			const translationPromise = translationService.getTranslation("Hello");
			await waitForHandler(mockVideo, "oncanplaythrough");
			mockVideo.oncanplaythrough();
			await translationPromise;

			expect(translateMsg).toHaveBeenCalledWith("Hello", "");

			createElementSpy.mockRestore();
		});

		test("throws user-facing error when API response has no videoUrl", async () => {
			translateMsg.mockResolvedValue({ gloss: ["HELLO"] });

			await expect(translationService.getTranslation("Hello")).rejects.toThrow(
				"Your message was unable to be translated."
			);
		});

		test("rethrows errors from preloadVideo", async () => {
			translateMsg.mockResolvedValue({ videoUrl: "https://video.test/translated.mp4" });
			const mockVideo = buildMockVideo();
			const createElementSpy = vi
				.spyOn(document, "createElement")
				.mockReturnValue(mockVideo);

			const translationPromise = translationService.getTranslation("Hello");
			await waitForHandler(mockVideo, "onerror");
			mockVideo.onerror();

			await expect(translationPromise).rejects.toThrow(
				"Failed to load video"
			);

			createElementSpy.mockRestore();
		});

		test("rethrows errors from translateMsg", async () => {
			translateMsg.mockRejectedValue(new Error("translation failed"));

			await expect(translationService.getTranslation("Hello")).rejects.toThrow(
				"translation failed"
			);
		});
	});
});
