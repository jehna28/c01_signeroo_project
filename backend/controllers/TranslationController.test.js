import { beforeEach, describe, expect, test, vi } from "vitest";
import TranslationController from "./TranslationController.js";
import { NotFoundError } from "../errors/AppErrors.js";

const createMockRes = () => {
	const res = {};
	res.status = vi.fn().mockReturnValue(res);
	res.json = vi.fn().mockReturnValue(res);
	return res;
};

describe("TranslationController", () => {
	let translationService;
	let controller;

	beforeEach(() => {
		translationService = {
			translatePhrase: vi.fn()
		};
		controller = new TranslationController(translationService);
	});

	test("returns 400 when text input is missing", async () => {
		const req = { body: { emotion: "happy", language: "SASL" } };
		const res = createMockRes();

		await controller.translate(req, res);

		expect(translationService.translatePhrase).not.toHaveBeenCalled();
		expect(res.status).toHaveBeenCalledWith(400);
		expect(res.json).toHaveBeenCalledWith({ error: "Text input is required" });
	});

	test("uses default SASL language when language is null or undefined", async () => {
		const req = { body: { text: "Hello", emotion: "happy" } };
		const res = createMockRes();
		const result = { gloss: ["HELLO"] };
		translationService.translatePhrase.mockResolvedValue(result);

		await controller.translate(req, res);

		expect(translationService.translatePhrase).toHaveBeenCalledWith("Hello", "happy", "SASL");
		expect(res.status).toHaveBeenCalledWith(200);
		expect(res.json).toHaveBeenCalledWith({ result });
	});

	test("passes explicit language to translation service", async () => {
		const req = { body: { text: "Hello", emotion: "happy", language: "BSL" } };
		const res = createMockRes();
		const result = { gloss: ["HELLO"] };
		translationService.translatePhrase.mockResolvedValue(result);

		await controller.translate(req, res);

		expect(translationService.translatePhrase).toHaveBeenCalledWith("Hello", "happy", "BSL");
		expect(res.status).toHaveBeenCalledWith(200);
		expect(res.json).toHaveBeenCalledWith({ result });
	});

	test("returns 404 when translation service throws NotFoundError", async () => {
		const req = { body: { text: "unknown phrase", emotion: "", language: "SASL" } };
		const res = createMockRes();
		const error = new NotFoundError("No translation found");
		const logSpy = vi.spyOn(console, "log").mockImplementation(() => {});
		translationService.translatePhrase.mockRejectedValue(error);

		await controller.translate(req, res);

		expect(logSpy).toHaveBeenCalledWith(error);
		expect(res.status).toHaveBeenCalledWith(404);
		expect(res.json).toHaveBeenCalledWith({ error: "No translation found" });

		logSpy.mockRestore();
	});

	test("returns 500 when translation service throws unexpected error", async () => {
		const req = { body: { text: "Hello", emotion: "", language: "SASL" } };
		const res = createMockRes();
		const error = new Error("unexpected failure");
		const logSpy = vi.spyOn(console, "log").mockImplementation(() => {});
		translationService.translatePhrase.mockRejectedValue(error);

		await controller.translate(req, res);

		expect(logSpy).toHaveBeenCalledWith(error);
		expect(res.status).toHaveBeenCalledWith(500);
		expect(res.json).toHaveBeenCalledWith({ error: "Internal server error" });

		logSpy.mockRestore();
	});
});
