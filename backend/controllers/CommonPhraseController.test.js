import { beforeEach, describe, expect, test, vi } from "vitest";
import CommonPhraseController from "./CommonPhraseController.js";
import { ExistsError } from "../errors/AppErrors.js";

const createMockRes = () => {
	const res = {};
	res.status = vi.fn().mockReturnValue(res);
	res.json = vi.fn().mockReturnValue(res);
	return res;
};

describe("CommonPhraseController", () => {
	let commonPhraseService;
	let controller;

	beforeEach(() => {
		commonPhraseService = {
			addCategory: vi.fn(),
			addPhrase: vi.fn(),
			getAllCategories: vi.fn(),
			getPhrasesByCategory: vi.fn()
		};

		controller = new CommonPhraseController(commonPhraseService);
	});

	describe("addCategory", () => {
		test("returns 201 when category is added successfully", async () => {
			const req = { body: { category: "Greetings" } };
			const res = createMockRes();

			await controller.addCategory(req, res);

			expect(commonPhraseService.addCategory).toHaveBeenCalledWith("Greetings");
			expect(res.status).toHaveBeenCalledWith(201);
			expect(res.json).toHaveBeenCalledWith({
				message: "Category 'Greetings' added successfully"
			});
		});

		test("returns 400 when category is missing", async () => {
			const req = { body: {} };
			const res = createMockRes();

			await controller.addCategory(req, res);

			expect(commonPhraseService.addCategory).not.toHaveBeenCalled();
			expect(res.status).toHaveBeenCalledWith(400);
			expect(res.json).toHaveBeenCalledWith({
				error: "Category name is required"
			});
		});

		test("returns 409 when category already exists", async () => {
			const req = { body: { category: "Greetings" } };
			const res = createMockRes();
			commonPhraseService.addCategory.mockRejectedValue(
				new ExistsError("Category already exists")
			);

			await controller.addCategory(req, res);

			expect(res.status).toHaveBeenCalledWith(409);
			expect(res.json).toHaveBeenCalledWith({ error: "Category already exists" });
		});

		test("returns 500 on unexpected errors", async () => {
			const req = { body: { category: "Greetings" } };
			const res = createMockRes();
			const error = new Error("unexpected");
			const logSpy = vi.spyOn(console, "log").mockImplementation(() => {});
			commonPhraseService.addCategory.mockRejectedValue(error);

			await controller.addCategory(req, res);

			expect(logSpy).toHaveBeenCalledWith(error);
			expect(res.status).toHaveBeenCalledWith(500);
			expect(res.json).toHaveBeenCalledWith({ error: "Internal server error" });
			logSpy.mockRestore();
		});
	});

	describe("addPhrase", () => {
		test("returns 201 when phrase is added successfully", async () => {
			const req = {
				body: {
					phrase: "Hello",
					category: "Greetings",
					videoFile: "hello.mp4"
				}
			};
			const res = createMockRes();
			const createdPhrase = {
				phrase: "Hello",
				category: "Greetings",
				video_url: "hello.mp4"
			};
			commonPhraseService.addPhrase.mockResolvedValue(createdPhrase);

			await controller.addPhrase(req, res);

			expect(commonPhraseService.addPhrase).toHaveBeenCalledWith(
				"Hello",
				"Greetings",
				"hello.mp4"
			);
			expect(res.status).toHaveBeenCalledWith(201);
			expect(res.json).toHaveBeenCalledWith({
				message: "Phrase 'Hello' added successfully",
				phrase: createdPhrase
			});
		});

		test("returns 400 when phrase is missing", async () => {
			const req = { body: { category: "Greetings" } };
			const res = createMockRes();

			await controller.addPhrase(req, res);

			expect(commonPhraseService.addPhrase).not.toHaveBeenCalled();
			expect(res.status).toHaveBeenCalledWith(400);
			expect(res.json).toHaveBeenCalledWith({
				error: "Phrase and category are required"
			});
		});

		test("returns 400 when category is missing", async () => {
			const req = { body: { phrase: "Hello" } };
			const res = createMockRes();

			await controller.addPhrase(req, res);

			expect(commonPhraseService.addPhrase).not.toHaveBeenCalled();
			expect(res.status).toHaveBeenCalledWith(400);
			expect(res.json).toHaveBeenCalledWith({
				error: "Phrase and category are required"
			});
		});

		test("returns 409 when phrase already exists", async () => {
			const req = { body: { phrase: "Hello", category: "Greetings" } };
			const res = createMockRes();
			commonPhraseService.addPhrase.mockRejectedValue(
				new ExistsError("Phrase already exists")
			);

			await controller.addPhrase(req, res);

			expect(res.status).toHaveBeenCalledWith(409);
			expect(res.json).toHaveBeenCalledWith({ error: "Phrase already exists" });
		});

		test("returns 500 on unexpected errors", async () => {
			const req = { body: { phrase: "Hello", category: "Greetings" } };
			const res = createMockRes();
			commonPhraseService.addPhrase.mockRejectedValue(new Error("unexpected"));

			await controller.addPhrase(req, res);

			expect(res.status).toHaveBeenCalledWith(500);
			expect(res.json).toHaveBeenCalledWith({ error: "Internal server error" });
		});
	});

	describe("getCategories", () => {
		test("returns 200 and categories on success", async () => {
			const req = {};
			const res = createMockRes();
			const categories = ["Greetings", "Emergency"];
			commonPhraseService.getAllCategories.mockResolvedValue(categories);

			await controller.getCategories(req, res);

			expect(commonPhraseService.getAllCategories).toHaveBeenCalledTimes(1);
			expect(res.status).toHaveBeenCalledWith(200);
			expect(res.json).toHaveBeenCalledWith({ categories });
		});

		test("returns 500 on unexpected errors", async () => {
			const req = {};
			const res = createMockRes();
			commonPhraseService.getAllCategories.mockRejectedValue(new Error("unexpected"));

			await controller.getCategories(req, res);

			expect(res.status).toHaveBeenCalledWith(500);
			expect(res.json).toHaveBeenCalledWith({ error: "Internal server error" });
		});
	});

	describe("getPhrasesInCategory", () => {
		test("returns 200 and phrases on success", async () => {
			const req = { params: { category: "Greetings" } };
			const res = createMockRes();
			const phrases = [{ phrase: "Hello" }, { phrase: "Good morning" }];
			commonPhraseService.getPhrasesByCategory.mockResolvedValue(phrases);

			await controller.getPhrasesInCategory(req, res);

			expect(commonPhraseService.getPhrasesByCategory)
				.toHaveBeenCalledWith("Greetings");
			expect(res.status).toHaveBeenCalledWith(200);
			expect(res.json).toHaveBeenCalledWith({ phrases });
		});

		test("returns 500 on unexpected errors", async () => {
			const req = { params: { category: "Greetings" } };
			const res = createMockRes();
			commonPhraseService.getPhrasesByCategory.mockRejectedValue(
				new Error("unexpected")
			);

			await controller.getPhrasesInCategory(req, res);

			expect(res.status).toHaveBeenCalledWith(500);
			expect(res.json).toHaveBeenCalledWith({ error: "Internal server error" });
		});
	});
});
