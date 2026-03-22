import { afterEach, describe, expect, test, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Record from "./Record.jsx";
import { MemoryRouter } from "react-router-dom";
import * as speechAPI from "../api/speech";

// mock API calls
vi.mock("../api/speech", () => ({
  convertToText: vi.fn(),
}));

describe("Record", () => {
  afterEach(() => {
    vi.clearAllMocks();
  });

  describe("RecordPage", () => {
    test("renders start and cancel buttons", async () => {
      render(
        <MemoryRouter>
          <Record />
        </MemoryRouter>,
      );
      expect(screen.getByText("Start Recording")).toBeInTheDocument();
      expect(screen.getByText("Cancel Recording")).toBeInTheDocument();
    });

    test("displays maximum duration text when not recording", async () => {
      render(
        <MemoryRouter>
          <Record />
        </MemoryRouter>,
      );
      const maxDurationText = screen.getByText("Maximum 10 seconds");
      expect(maxDurationText).toBeInTheDocument();
    });

    test("displays error message when errorMessage is set", async () => {
      // need to mock getusermedia for permission failure
      const mockGetUserMedia = vi.fn(() => {
        const error = new Error("testing mic permission not granted");
        error.name = "NotAllowedError";
        return Promise.reject(error);
      });
      global.navigator.mediaDevices = {
        getUserMedia: mockGetUserMedia,
      };
      const user = userEvent.setup();
      render(
        <MemoryRouter>
          <Record />
        </MemoryRouter>,
      );
      const startButton = screen.getByText("Start Recording");
      await user.click(startButton);
      const errorText = await screen.findByText(
        "Microphone permission was not granted. Please allow microphone access to record.",
      );
      expect(errorText).toBeInTheDocument();
    });
  });

  test("displays recorded audio section when recordedURL exists", async () => {
    // mock mediaStream and MediaRecorder to simulate recording
    const mockMediaStream = { getTracks: () => [] };
    global.navigator.mediaDevices = {
      getUserMedia: vi.fn(() => Promise.resolve(mockMediaStream)),
    };
    class MockMediaRecorder {
      constructor(stream) {
        this.stream = stream;
        this.state = "inactive";
        this.ondataavailable = null;
        this.onstop = null;
      }
      start() {
        this.state = "recording";
      }
      stop() {
        this.state = "inactive";
        if (this.ondataavailable) {
          this.ondataavailable({
            data: new Blob(["test audio"], { type: "audio/webm" }),
            size: 1,
          });
        }
        if (this.onstop) this.onstop();
      }
    }
    global.MediaRecorder = MockMediaRecorder;

    render(
      <MemoryRouter>
        <Record />
      </MemoryRouter>,
    );
    const user = userEvent.setup();

    const startButton = screen.getByText("Start Recording");
    await user.click(startButton);
    const stopButton = screen.getByText("Stop Recording");
    await user.click(stopButton);

    const recordedAudioText = await screen.findByText(
      "Your audio is recorded!",
    );
    expect(recordedAudioText).toBeInTheDocument();
  });

  describe("Recording", () => {
    test("starts recording when start button clicked", async () => {
      // mock mediaStream to simulate start of recording
      const mockMediaStream = { getTracks: () => [] };
      global.navigator.mediaDevices = {
        getUserMedia: vi.fn(() => Promise.resolve(mockMediaStream)),
      };
      render(
        <MemoryRouter>
          <Record />
        </MemoryRouter>,
      );
      const user = userEvent.setup();
      const startButton = screen.getByText("Start Recording");
      await user.click(startButton);
      const stopButton = screen.getByText("Stop Recording");
      expect(stopButton).toBeInTheDocument();
    });
    test("stops recording when stop button clicked", async () => {
      // mock mediaStream and MediaRecorder to simulate recording
      const mockMediaStream = { getTracks: () => [] };
      global.navigator.mediaDevices = {
        getUserMedia: vi.fn(() => Promise.resolve(mockMediaStream)),
      };
      class MockMediaRecorder {
        constructor(stream) {
          this.stream = stream;
          this.state = "inactive";
          this.ondataavailable = null;
          this.onstop = null;
        }
        start() {
          this.state = "recording";
        }
        stop() {
          this.state = "inactive";
          if (this.ondataavailable) {
            this.ondataavailable({
              data: new Blob(["test audio"], { type: "audio/webm" }),
              size: 1,
            });
          }
          if (this.onstop) this.onstop();
        }
      }
      global.MediaRecorder = MockMediaRecorder;
      render(
        <MemoryRouter>
          <Record />
        </MemoryRouter>,
      );
      const user = userEvent.setup();
      const startButton = screen.getByText("Start Recording");
      await user.click(startButton);
      const stopButton = screen.getByText("Stop Recording");
      expect(stopButton).toBeInTheDocument();
      await user.click(stopButton);
      const redoButton = screen.getByText("Redo Recording");
      expect(redoButton).toBeInTheDocument();
    });
  });

  describe("Cancel Recording", () => {
    test("stops recording and clears recordedURL when cancel clicked", async () => {
      // mock mediaStream and MediaRecorder to simulate recording
      const mockMediaStream = { getTracks: () => [] };
      global.navigator.mediaDevices = {
        getUserMedia: vi.fn(() => Promise.resolve(mockMediaStream)),
      };
      class MockMediaRecorder {
        constructor(stream) {
          this.stream = stream;
          this.state = "inactive";
          this.ondataavailable = null;
          this.onstop = null;
        }
        start() {
          this.state = "recording";
        }
        stop() {
          this.state = "inactive";
          if (this.ondataavailable) {
            this.ondataavailable({
              data: new Blob(["test audio"], { type: "audio/webm" }),
              size: 1,
            });
          }
          if (this.onstop) this.onstop();
        }
      }
      global.MediaRecorder = MockMediaRecorder;
      render(
        <MemoryRouter>
          <Record />
        </MemoryRouter>,
      );
      const user = userEvent.setup();
      const startButton = screen.getByText("Start Recording");
      await user.click(startButton);
      const stopButton = screen.getByText("Stop Recording");
      await user.click(stopButton);
      const recordedAudioLabel = screen.getByText("Your audio is recorded!");
      expect(recordedAudioLabel).toBeInTheDocument();
      const cancelButton = screen.getByText("Cancel Recording");
      await user.click(cancelButton);
      expect(
        screen.queryByText("Your audio is recorded!"),
      ).not.toBeInTheDocument();
    });
  });

  describe("Convert to Text", () => {
    test("calls convertToText when convert button clicked", async () => {
      // mock mediaStream and MediaRecorder to simulate recording
      const mockMediaStream = { getTracks: () => [] };
      global.navigator.mediaDevices = {
        getUserMedia: vi.fn(() => Promise.resolve(mockMediaStream)),
      };
      class MockMediaRecorder {
        constructor(stream) {
          this.stream = stream;
          this.state = "inactive";
          this.ondataavailable = null;
          this.onstop = null;
        }
        start() {
          this.state = "recording";
        }
        stop() {
          this.state = "inactive";
          if (this.ondataavailable) {
            this.ondataavailable({
              data: new Blob(["test audio"], { type: "audio/webm" }),
              size: 1,
            });
          }
          if (this.onstop) this.onstop();
        }
      }
      global.MediaRecorder = MockMediaRecorder;
      speechAPI.convertToText.mockResolvedValueOnce("mock transcript");
      render(
        <MemoryRouter>
          <Record />
        </MemoryRouter>,
      );

      const user = userEvent.setup();
      const startButton = screen.getByText("Start Recording");
      await user.click(startButton);
      const stopButton = screen.getByText("Stop Recording");
      await user.click(stopButton);
      const convertButton = screen.getByText("Convert to Editable Text!");
      await user.click(convertButton);

      expect(speechAPI.convertToText).toHaveBeenCalledTimes(1);
      expect(speechAPI.convertToText).toHaveBeenCalledWith(expect.any(Blob));
    });
    test("sets errorMessage if conversion fails or transcript is empty", async () => {
      // mock mediaStream and MediaRecorder to simulate recording
      const mockMediaStream = { getTracks: () => [] };
      global.navigator.mediaDevices = {
        getUserMedia: vi.fn(() => Promise.resolve(mockMediaStream)),
      };
      class MockMediaRecorder {
        constructor(stream) {
          this.stream = stream;
          this.state = "inactive";
          this.ondataavailable = null;
          this.onstop = null;
        }
        start() {
          this.state = "recording";
        }
        stop() {
          this.state = "inactive";
          if (this.ondataavailable) {
            this.ondataavailable({
              data: new Blob(["test audio"], { type: "audio/webm" }),
              size: 1,
            });
          }
          if (this.onstop) this.onstop();
        }
      }
      global.MediaRecorder = MockMediaRecorder;
      speechAPI.convertToText.mockResolvedValueOnce("");
      render(
        <MemoryRouter>
          <Record />
        </MemoryRouter>,
      );
      const user = userEvent.setup();
      const startButton = screen.getByText("Start Recording");
      await user.click(startButton);
      const stopButton = screen.getByText("Stop Recording");
      await user.click(stopButton);
      const convertButton = screen.getByText("Convert to Editable Text!");
      await user.click(convertButton);
      const errorMsg = await screen.findByText(
        "Translation to text failed. Please try recording again with clearer audio.",
      );
      expect(errorMsg).toBeInTheDocument();
    });
  });
});
