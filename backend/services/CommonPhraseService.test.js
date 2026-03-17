import { beforeEach, describe, expect, test, vi } from "vitest";
import CommonPhraseService from "./CommonPhraseService.js";
import { ExistsError } from "../errors/AppErrors.js";

describe("CommonPhraseService", () => {
	let commonPhraseRepository;
	let service;

	beforeEach(() => {
		commonPhraseRepository = {
			isCategoryExists: vi.fn(),
			addCommonPhraseCategory: vi.fn(),
			getCommonPhrase: vi.fn(),
			addCommonPhrase: vi.fn(),
			fetchCommonPhraseCategories: vi.fn(),
			fetchCommonPhrasesByCategory: vi.fn(),
		};

		service = new CommonPhraseService(commonPhraseRepository);
	});

	describe("addCategory", () => {
		test("add common category when category does not exist", async () => {
			commonPhraseRepository.isCategoryExists.mockResolvedValue(false);
			commonPhraseRepository.addCommonPhraseCategory.mockResolvedValue({
				category: "Numbers"
			});

			const result = await service.addCategory("Numbers");

			expect(commonPhraseRepository.isCategoryExists).toHaveBeenCalledWith("Numbers");
			expect(commonPhraseRepository.addCommonPhraseCategory).toHaveBeenCalledWith("Numbers");
			expect(result).toEqual({ category: "Numbers" });
		});

		test("throws ExistsError when category already exists", async () => {
			commonPhraseRepository.isCategoryExists.mockResolvedValue(true);

			await expect(service.addCategory("Numbers")).rejects.toThrow(ExistsError);
			expect(commonPhraseRepository.addCommonPhraseCategory).not.toHaveBeenCalled();
		});
	});

	describe("addPhrase", () => {
		test("adds phrase when common phrase does not exist", async () => {
			commonPhraseRepository.getCommonPhrase.mockResolvedValue(null);
			commonPhraseRepository.addCommonPhrase.mockResolvedValue({
				phrase: "Hello",
				category: "Greetings",
				videoUrl: "hello.webm"
			});

			const result = await service.addPhrase("  Hello  ", "Greetings", "hello.webm");

			expect(commonPhraseRepository.getCommonPhrase).toHaveBeenCalledWith("Hello");
			expect(commonPhraseRepository.addCommonPhrase).toHaveBeenCalledWith("  Hello  ", "Greetings", "hello.webm");
			expect(result).toEqual({
				phrase: "Hello",
				category: "Greetings",
				videoUrl: "hello.webm"
			});
		});

		test("throws ExistsError when common phrase already exists", async () => {
			commonPhraseRepository.getCommonPhrase.mockResolvedValue({ phrase: "Hello" });

			await expect(service.addPhrase("Hello", "Greetings", "hello.webm")).rejects.toThrow(ExistsError);
			expect(commonPhraseRepository.addCommonPhrase).not.toHaveBeenCalled();
		});
	});

	describe("getAllCategories", () => {
		test("returns all common phrase categories from repository", async () => {
			const categories = ["Greetings", "Emergency"];
			commonPhraseRepository.fetchCommonPhraseCategories.mockResolvedValue(categories);

			const result = await service.getAllCategories();

			expect(commonPhraseRepository.fetchCommonPhraseCategories).toHaveBeenCalledTimes(1);
			expect(result).toEqual(categories);
		});
	});

	describe("getPhrasesByCategory", () => {
		test("returns common phrases in specified category", async () => {
			const phrases = [{ phrase: "Hello" }, { phrase: "Good morning" }];
			commonPhraseRepository.fetchCommonPhrasesByCategory.mockResolvedValue(phrases);

			const result = await service.getPhrasesByCategory("Greetings");

			expect(commonPhraseRepository.fetchCommonPhrasesByCategory)
				.toHaveBeenCalledWith("Greetings");
			expect(result).toEqual(phrases);
		});
	});
});
