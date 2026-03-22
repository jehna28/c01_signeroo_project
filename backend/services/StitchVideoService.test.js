import { beforeEach, describe, expect, test, vi } from "vitest";
import path from "path";

const {
	mockFfmpeg,
	mockMkdir,
	mockWriteFile,
	mockReadFile,
	mockUnlink
} = vi.hoisted(() => ({
	mockFfmpeg: vi.fn(),
	mockMkdir: vi.fn(),
	mockWriteFile: vi.fn(),
	mockReadFile: vi.fn(),
	mockUnlink: vi.fn()
}));

vi.mock("fluent-ffmpeg", () => ({
	default: mockFfmpeg
}));

vi.mock("fs/promises", () => {
	const fsMock = {
		mkdir: mockMkdir,
		writeFile: mockWriteFile,
		readFile: mockReadFile,
		unlink: mockUnlink
	};

	return {
		default: fsMock,
		...fsMock
	};
});

import StitchVideoService from "./StitchVideoService.js";

function buildFfmpegChain(runImpl) {
	const handlers = {};

	return {
		input: vi.fn().mockReturnThis(),
		inputOptions: vi.fn().mockReturnThis(),
		outputOptions: vi.fn().mockReturnThis(),
		output: vi.fn().mockReturnThis(),
		on: vi.fn().mockImplementation(function (event, cb) {
			handlers[event] = cb;
			return this;
		}),
		run: vi.fn().mockImplementation(() => runImpl(handlers))
	};
}

describe("StitchVideoService", () => {
	let glossVideoRepository;
	let videoAssetService;
	let service;

	beforeEach(() => {
		vi.clearAllMocks();

		glossVideoRepository = {};
		videoAssetService = {
			downloadVideo: vi.fn().mockResolvedValue()
		};
		service = new StitchVideoService(glossVideoRepository, videoAssetService);

		mockMkdir.mockResolvedValue();
		mockWriteFile.mockResolvedValue();
		mockReadFile.mockResolvedValue(Buffer.from("merged-video"));
		mockUnlink.mockResolvedValue();
	});

	test("throws when fewer than 2 segments are provided", async () => {
		await expect(service.merge(["https://video.test/one.mp4"])).rejects.toThrow(
			"At least 2 video segments are required for merging"
		);
		expect(videoAssetService.downloadVideo).not.toHaveBeenCalled();
	});

	test("downloads, stitches, returns file name and buffer, then cleans up temp files", async () => {
		vi.spyOn(Date, "now").mockReturnValue(1700000000000);
		const chain = buildFfmpegChain((handlers) => handlers.end());
		mockFfmpeg.mockReturnValue(chain);

		const [fileName, buffer] = await service.merge([
			"https://video.test/1.mp4",
			"https://video.test/2.mp4"
		]);

		const tempDir = path.join(process.cwd(), "tmp");
		const firstSegment = path.join(tempDir, "segment_1700000000000_0.mp4");
		const secondSegment = path.join(tempDir, "segment_1700000000000_1.mp4");
		const fileListPath = path.join(tempDir, "filelist_1700000000000.txt");
		const mergedOutputPath = path.join(tempDir, "merged_1700000000000.mp4");

		expect(fileName).toBe("merged_1700000000000");
		expect(buffer).toEqual(Buffer.from("merged-video"));

		expect(mockMkdir).toHaveBeenCalledWith(tempDir, { recursive: true });
		expect(videoAssetService.downloadVideo).toHaveBeenCalledWith("https://video.test/1.mp4", firstSegment);
		expect(videoAssetService.downloadVideo).toHaveBeenCalledWith("https://video.test/2.mp4", secondSegment);

		expect(mockWriteFile).toHaveBeenCalledWith(
			fileListPath,
			`file '${firstSegment}'\nfile '${secondSegment}'`
		);

		expect(chain.input).toHaveBeenCalledWith(fileListPath);
		expect(chain.output).toHaveBeenCalledWith(mergedOutputPath);
		expect(mockReadFile).toHaveBeenCalledWith(mergedOutputPath);

		expect(mockUnlink).toHaveBeenCalledWith(firstSegment);
		expect(mockUnlink).toHaveBeenCalledWith(secondSegment);
		expect(mockUnlink).toHaveBeenCalledWith(mergedOutputPath);
		expect(mockUnlink).toHaveBeenCalledWith(fileListPath);
	});

	test("wraps ffmpeg errors and still performs cleanup", async () => {
		vi.spyOn(Date, "now").mockReturnValue(1700000000001);
		const chain = buildFfmpegChain((handlers) =>
			handlers.error(new Error("ffmpeg failed"))
		);
		mockFfmpeg.mockReturnValue(chain);

		await expect(
			service.merge(["https://video.test/1.mp4", "https://video.test/2.mp4"])
		).rejects.toThrow("Failed to create translation video: ffmpeg failed");

		const tempDir = path.join(process.cwd(), "tmp");
		const firstSegment = path.join(tempDir, "segment_1700000000001_0.mp4");
		const secondSegment = path.join(tempDir, "segment_1700000000001_1.mp4");
		const fileListPath = path.join(tempDir, "filelist_1700000000001.txt");
		const mergedOutputPath = path.join(tempDir, "merged_1700000000001.mp4");

		expect(mockUnlink).toHaveBeenCalledWith(firstSegment);
		expect(mockUnlink).toHaveBeenCalledWith(secondSegment);
		expect(mockUnlink).toHaveBeenCalledWith(mergedOutputPath);
		expect(mockUnlink).toHaveBeenCalledWith(fileListPath);
	});
});
