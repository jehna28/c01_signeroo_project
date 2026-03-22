import { beforeEach, describe, expect, test, vi } from "vitest";

const { mockFetch, mockPipeline, mockCreateWriteStream } = vi.hoisted(() => ({
	mockFetch: vi.fn(),
	mockPipeline: vi.fn(),
	mockCreateWriteStream: vi.fn()
}));

vi.mock("node-fetch", () => ({
	default: mockFetch
}));

vi.mock("stream/promises", () => ({
	pipeline: mockPipeline
}));

vi.mock("fs", () => ({
	createWriteStream: mockCreateWriteStream
}));

import VideoAssetService from "./VideoAssetService.js";

describe("VideoAssetService", () => {
	let service;

	beforeEach(() => {
		vi.clearAllMocks();
		service = new VideoAssetService();
	});

	test("downloads video to output path when response is ok", async () => {
		const mockBody = { stream: true };
		const mockWritable = { writable: true };

		mockFetch.mockResolvedValue({
			ok: true,
			body: mockBody
		});
		mockCreateWriteStream.mockReturnValue(mockWritable);
		mockPipeline.mockResolvedValue();

		await service.downloadVideo("https://video.test/hello.mp4", "/tmp/hello.mp4");

		expect(mockFetch).toHaveBeenCalledWith("https://video.test/hello.mp4");
		expect(mockCreateWriteStream).toHaveBeenCalledWith("/tmp/hello.mp4");
		expect(mockPipeline).toHaveBeenCalledWith(mockBody, mockWritable);
	});

	test("throws when fetch response is not ok", async () => {
		mockFetch.mockResolvedValue({
			ok: false,
			statusText: "Not Found"
		});

		await expect(
			service.downloadVideo("https://video.test/missing.mp4", "/tmp/missing.mp4")
		).rejects.toThrow("Failed to download video from https://video.test/missing.mp4: Not Found");
	});

	test("rethrows pipeline errors", async () => {
		const mockBody = { stream: true };
		const mockWritable = { writable: true };

		mockFetch.mockResolvedValue({
			ok: true,
			body: mockBody
		});
		mockCreateWriteStream.mockReturnValue(mockWritable);
		mockPipeline.mockRejectedValue(new Error("write failed"));

		await expect(
			service.downloadVideo("https://video.test/broken.mp4", "/tmp/broken.mp4")
		).rejects.toThrow("write failed");
	});
});
