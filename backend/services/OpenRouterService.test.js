import { beforeEach, describe, expect, test, vi } from "vitest";

const { mockSend, MockOpenRouter } = vi.hoisted(() => {
	const send = vi.fn();
	const ctor = vi.fn(function () {
		return {
			chat: {
				send
			}
		};
	});

	return {
		mockSend: send,
		MockOpenRouter: ctor
	};
});

vi.mock("@openrouter/sdk", () => {
	return {
		OpenRouter: MockOpenRouter
	};
});

import { OpenRouter } from "@openrouter/sdk";
import OpenRouterService from "./OpenRouterService.js";

describe("OpenRouterService", () => {
	beforeEach(() => {
		vi.clearAllMocks();
		process.env.OPENROUTER_API_KEY = "test-api-key";
	});

	test("creates SDK client with API key", () => {
		// eslint-disable-next-line no-new
		new OpenRouterService();

		expect(OpenRouter).toHaveBeenCalledWith({ apiKey: "test-api-key" });
	});

	test("sends system and user prompt and returns model content", async () => {
		mockSend.mockResolvedValue({
			choices: [
				{
					message: {
						content: "YESTERDAY STORE ME GO"
					}
				}
			]
		});

		const service = new OpenRouterService();
		const result = await service.sendPrompt("I went to the store yesterday");

		expect(mockSend).toHaveBeenCalledTimes(1);
		const payload = mockSend.mock.calls[0][0];

		expect(payload.chatGenerationParams.model).toBe("openai/gpt-oss-120b:free");
		expect(payload.chatGenerationParams.messages[0].role).toBe("system");
		expect(payload.chatGenerationParams.messages[1]).toEqual({
			role: "user",
			content: "I went to the store yesterday"
		});
		expect(result).toBe("YESTERDAY STORE ME GO");
	});

	test("rethrows SDK failures", async () => {
		mockSend.mockRejectedValue(new Error("OpenRouter unavailable"));

		const service = new OpenRouterService();

		await expect(service.sendPrompt("Hello")).rejects.toThrow("OpenRouter unavailable");
	});
});
