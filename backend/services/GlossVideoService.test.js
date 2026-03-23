import { beforeEach, describe, expect, test, vi } from "vitest";
import GlossVideoService from "./GlossVideoService.js";
import { NotFoundError } from "../errors/AppErrors.js";

describe("GlossVideoService", () => {
	let glossVideoRepository;
	let service;

	beforeEach(() => {
		glossVideoRepository = {
			fetchGlossVideoByLanguage: vi.fn(),
			addTranslationVideo: vi.fn(),
			removeGlossVideo: vi.fn()
		};

		service = new GlossVideoService(glossVideoRepository);
	});

	describe("fetchGlossVideo", () => {
		test("fetches a gloss video with default language", async () => {
			glossVideoRepository.fetchGlossVideoByLanguage.mockResolvedValue("https://video.test/hello.mp4");

			const result = await service.fetchGlossVideo("HELLO");

			expect(glossVideoRepository.fetchGlossVideoByLanguage).toHaveBeenCalledWith("HELLO", "SASL");
			expect(result).toBe("https://video.test/hello.mp4");
		});

		test("fetches a gloss video with a custom language", async () => {
			glossVideoRepository.fetchGlossVideoByLanguage.mockResolvedValue("https://video.test/hello-bsl.mp4");

			const result = await service.fetchGlossVideo("HELLO", "BSL");

			expect(glossVideoRepository.fetchGlossVideoByLanguage).toHaveBeenCalledWith("HELLO", "BSL");
			expect(result).toBe("https://video.test/hello-bsl.mp4");
		});
	});

	describe("fetchGlossVideos", () => {
		test("returns video URLs when all glosses are found", async () => {
			vi.spyOn(service, "fetchGlossVideo")
				.mockResolvedValueOnce("https://video.test/hello.mp4")
				.mockResolvedValueOnce("https://video.test/help.mp4");

			const result = await service.fetchGlossVideos(["HELLO", "HELP"]);

			expect(result).toEqual([
				"https://video.test/hello.mp4",
				"https://video.test/help.mp4"
			]);
		});

		test("throws NotFoundError listing all missing glosses", async () => {
			vi.spyOn(service, "fetchGlossVideo")
				.mockResolvedValueOnce("https://video.test/hello.mp4")
				.mockRejectedValueOnce(new Error("missing HELP"))
				.mockRejectedValueOnce(new Error("missing WATER"));

			const promise = service.fetchGlossVideos(["HELLO", "HELP", "WATER"]);

			await expect(promise).rejects.toThrow(NotFoundError);
			await expect(promise).rejects.toThrow(
				"No translation found for the following gloss(es): HELP, WATER"
			);
		});
	});

	describe("uploadTranslationVideo", () => {
		test("returns early when fileName is missing", async () => {
			const result = await service.uploadTranslationVideo("", Buffer.from("video"));

			expect(result).toBeUndefined();
			expect(glossVideoRepository.addTranslationVideo).not.toHaveBeenCalled();
		});

		test("returns early when video is missing", async () => {
			const result = await service.uploadTranslationVideo("merged_1", null);

			expect(result).toBeUndefined();
			expect(glossVideoRepository.addTranslationVideo).not.toHaveBeenCalled();
		});

		test("uploads translation video when valid args are provided", async () => {
			const videoBuffer = Buffer.from("video");
			glossVideoRepository.addTranslationVideo.mockResolvedValue("https://video.test/merged_1.mp4");

			const result = await service.uploadTranslationVideo("merged_1", videoBuffer);

			expect(glossVideoRepository.addTranslationVideo).toHaveBeenCalledWith("merged_1", videoBuffer);
			expect(result).toBe("https://video.test/merged_1.mp4");
		});
	});

	describe("removeTranslationVideo", () => {
		test("returns early when fileName is missing", async () => {
			const result = await service.removeTranslationVideo("");

			expect(result).toBeUndefined();
			expect(glossVideoRepository.removeGlossVideo).not.toHaveBeenCalled();
		});

		test("removes translation video when fileName exists", async () => {
			await service.removeTranslationVideo("merged_1");

			expect(glossVideoRepository.removeGlossVideo).toHaveBeenCalledWith("merged_1");
		});
	});
});
