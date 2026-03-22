import { describe, expect, test, vi, beforeEach } from "vitest";
import { translateMsg, saveMsg } from "./translation";

const mockFetch = vi.fn();
global.fetch = mockFetch;

describe("Translation API", () => {
	const API_BASE_URL = "http://localhost:3000";
	const mockToken = "jwt-token-123";

	beforeEach(() => {
		vi.clearAllMocks();
	});

	describe("translateMsg", () => {
		test("should translate phrase successfully", async () => {
			const phrase = "Hello";
			const mockResponse = {
				result: [{ gloss: "HELLO" }]
			};

			mockFetch.mockResolvedValueOnce({
				ok: true,
				json: () => Promise.resolve(mockResponse)
			});

			const result = await translateMsg(phrase);

			expect(mockFetch).toHaveBeenCalledWith(`${API_BASE_URL}/translate/`, {
				method: "POST",
				headers: {
					"Content-Type": "application/json"
				},
				body: JSON.stringify({ text: phrase })
			});
			expect(result).toEqual(mockResponse.result);
		});

		test("should return empty array when result field is missing", async () => {
			mockFetch.mockResolvedValueOnce({
				ok: true,
				json: () => Promise.resolve({})
			});

			const result = await translateMsg("Hi");

			expect(result).toEqual([]);
		});

		test("should throw error when translation response is not ok", async () => {
			mockFetch.mockResolvedValueOnce({
				ok: false,
				status: 500,
				json: () => Promise.resolve({ error: "Server error" })
			});

			await expect(translateMsg("Hello")).rejects.toThrow("Failed to translate phrase");
		});

		test("should rethrow fetch/network errors", async () => {
			mockFetch.mockRejectedValueOnce(new Error("Network error"));

			await expect(translateMsg("Hello")).rejects.toThrow("Network error");
		});
	});

	describe("saveMsg", () => {
		test("should save message successfully with provided fields", async () => {
			const mockResponse = { id: 12, saved: true };

			mockFetch.mockResolvedValueOnce({
				ok: true,
				json: () => Promise.resolve(mockResponse)
			});

			const result = await saveMsg(
				"I need help",
				["I", "NEED", "HELP"],
				"urgent",
				"https://video.test/help.mp4",
				mockToken
			);

			expect(mockFetch).toHaveBeenCalledWith(`${API_BASE_URL}/messages`, {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
					Authorization: `Bearer ${mockToken}`
				},
				body: JSON.stringify({
					original_text: "I need help",
					gloss_sequence: ["I", "NEED", "HELP"],
					emotion: "urgent",
					video_url: "https://video.test/help.mp4"
				})
			});
			expect(result).toEqual(mockResponse);
		});

		test("should default emotion to empty string and video_url to null", async () => {
			mockFetch.mockResolvedValueOnce({
				ok: true,
				json: () => Promise.resolve({ id: 20 })
			});

			await saveMsg("Hello", ["HELLO"], undefined, undefined, mockToken);

			expect(mockFetch).toHaveBeenCalledWith(`${API_BASE_URL}/messages`, {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
					Authorization: `Bearer ${mockToken}`
				},
				body: JSON.stringify({
					original_text: "Hello",
					gloss_sequence: ["HELLO"],
					emotion: "",
					video_url: null
				})
			});
		});

		test("should throw backend error message when save fails", async () => {
			mockFetch.mockResolvedValueOnce({
				ok: false,
				status: 400,
				json: () => Promise.resolve({ error: "Missing required field" })
			});

			await expect(
				saveMsg("Hello", ["HELLO"], "", null, mockToken)
			).rejects.toThrow("Missing required field");
		});

		test("should throw fallback status message when save fails without error field", async () => {
			mockFetch.mockResolvedValueOnce({
				ok: false,
				status: 503,
				json: () => Promise.resolve({})
			});

			await expect(
				saveMsg("Hello", ["HELLO"], "", null, mockToken)
			).rejects.toThrow("error status: 503");
		});

		test("should rethrow fetch/network errors", async () => {
			mockFetch.mockRejectedValueOnce(new Error("Connection refused"));

			await expect(
				saveMsg("Hello", ["HELLO"], "", null, mockToken)
			).rejects.toThrow("Connection refused");
		});
	});
});
