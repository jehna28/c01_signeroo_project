import { describe, expect, test, vi, beforeEach } from "vitest";
import { fetchCategories, fetchPhrasesByCategory } from "./common-phrases";

const mockFetch = vi.fn();
global.fetch = mockFetch;

describe("Common Phrases API", () => {
	const API_BASE_URL = "http://localhost:3000";

	beforeEach(() => {
		vi.clearAllMocks();
	});

	describe("fetchCategories", () => {
		test("should fetch categories successfully", async () => {
			const mockResponse = {
				categories: [{ category: "Emergency" }, { category: "Travel" }]
			};

			mockFetch.mockResolvedValueOnce({
				ok: true,
				json: () => Promise.resolve(mockResponse)
			});

			const result = await fetchCategories();

			expect(mockFetch).toHaveBeenCalledWith(`${API_BASE_URL}/common-phrases/categories`);
			expect(result).toEqual(mockResponse.categories);
		});

		test("should return empty array when categories field is missing", async () => {
			mockFetch.mockResolvedValueOnce({
				ok: true,
				json: () => Promise.resolve({})
			});

			const result = await fetchCategories();

			expect(result).toEqual([]);
		});

		test("should throw error when response is not ok", async () => {
			mockFetch.mockResolvedValueOnce({
				ok: false,
				status: 500,
				json: () => Promise.resolve({ error: "Server error" })
			});

			await expect(fetchCategories()).rejects.toThrow("Failed to fetch categories");
		});

		test("should rethrow fetch/network errors", async () => {
			mockFetch.mockRejectedValueOnce(new Error("Network error"));

			await expect(fetchCategories()).rejects.toThrow("Network error");
		});
	});

	describe("fetchPhrasesByCategory", () => {
		test("should fetch phrases for a category successfully", async () => {
			const category = "Emergency";
			const mockResponse = {
				phrases: [{ phrase: "Call an ambulance" }, { phrase: "I need help" }]
			};

			mockFetch.mockResolvedValueOnce({
				ok: true,
				json: () => Promise.resolve(mockResponse)
			});

			const result = await fetchPhrasesByCategory(category);

			expect(mockFetch).toHaveBeenCalledWith(
				`${API_BASE_URL}/common-phrases/categories/${category}/phrases`
			);
			expect(result).toEqual(mockResponse.phrases);
		});

		test("should return empty array when phrases field is missing", async () => {
			mockFetch.mockResolvedValueOnce({
				ok: true,
				json: () => Promise.resolve({})
			});

			const result = await fetchPhrasesByCategory("Travel");

			expect(result).toEqual([]);
		});

		test("should throw error when response is not ok", async () => {
			mockFetch.mockResolvedValueOnce({
				ok: false,
				status: 404,
				json: () => Promise.resolve({ error: "Not found" })
			});

			await expect(fetchPhrasesByCategory("Unknown")).rejects.toThrow("Failed to fetch phrases");
		});

		test("should rethrow fetch/network errors", async () => {
			mockFetch.mockRejectedValueOnce(new Error("Timeout"));

			await expect(fetchPhrasesByCategory("Emergency")).rejects.toThrow("Timeout");
		});
	});
});
