import { beforeEach, describe, expect, test, vi } from "vitest";
import SpeechController from "./SpeechController.js";

const createMockRes = () => {
	const res = {};
	res.status = vi.fn().mockReturnValue(res);
	res.json = vi.fn().mockReturnValue(res);
	return res;
};

describe("SpeechController", () => {
	let speechService;
	let controller;

	beforeEach(() => {
		speechService = {
            transcribeAudio: vi.fn()
		};

		controller = new SpeechController(speechService);
	});

	describe("transcribe", () => {
		test("returns 400 when audio file is missing", async () => {
			const req = { body: null };
			const res = createMockRes();

			await controller.transcribe(req, res);

			expect(speechService.transcribeAudio).not.toHaveBeenCalled();
			expect(res.status).toHaveBeenCalledWith(400);
			expect(res.json).toHaveBeenCalledWith({
				error: "Audio file is required"
			});
		});

		test("returns 400 when audio file is empty", async () => {
			const req = { body: Buffer.from("") };
			const res = createMockRes();

			await controller.transcribe(req, res);

			expect(speechService.transcribeAudio).not.toHaveBeenCalled();
			expect(res.status).toHaveBeenCalledWith(400);
			expect(res.json).toHaveBeenCalledWith({
				error: "Audio file is required"
			});
		});

		test("returns 200 and transcript on success", async () => {
			const req = { body: Buffer.from("fake audio data") };
			const res = createMockRes();
            const transcript = "Hello world";
            speechService.transcribeAudio.mockResolvedValue(transcript);

            await controller.transcribe(req, res);

            expect(speechService.transcribeAudio).toHaveBeenCalledWith(req.body);
			expect(res.status).toHaveBeenCalledWith(200);
			expect(res.json).toHaveBeenCalledWith({ transcript });
		});

		test("returns 500 on unexpected errors", async () => {
			const req = { body: Buffer.from("fake audio data") };
			const res = createMockRes();
			const error = new Error("unexpected / Deepgram API fail");
			const logSpy = vi.spyOn(console, "log").mockImplementation(() => {});
			speechService.transcribeAudio.mockRejectedValue(error);

			await controller.transcribe(req, res);

			expect(logSpy).toHaveBeenCalledWith("Speech error:", error);
			expect(res.status).toHaveBeenCalledWith(500);
			expect(res.json).toHaveBeenCalledWith({ error: error.message });
			logSpy.mockRestore();
		});
	});

});
