import { describe, expect, test, vi, beforeEach, afterEach } from "vitest";
import MessageController from "./MessageController.js";
import supabase from "../supabase.js";

// Mock supabase
vi.mock("../supabase.js", () => ({
  default: {
    schema: vi.fn().mockReturnThis(),
    from: vi.fn().mockReturnThis(),
    insert: vi.fn().mockReturnThis(),
    select: vi.fn().mockReturnThis(),
    eq: vi.fn().mockReturnThis(),
    order: vi.fn().mockReturnThis(),
    single: vi.fn(),
  }
}));

// Helper to create mock response objects
const createMockRes = () => {
  const res = {};
  res.status = vi.fn().mockReturnValue(res);
  res.json = vi.fn().mockReturnValue(res);
  return res;
};

describe("MessageController", () => {
  let mockSupabase;
  let mockReq;
  let mockRes;

  beforeEach(() => {
    vi.clearAllMocks();
    mockSupabase = supabase;
    mockRes = createMockRes();
  });

  describe("saveMessage", () => {
    test("should successfully save a message with video_url", async () => {
      const mockUser = { id: 1 };
      const mockMessage = {
        id: 1,
        user_id: 1,
        original_text: "Hello world",
        gloss_sequence: ["HELLO", "WORLD"],
        emotion: "Happy",
        video_url: "https://storage.supabase.co/merged_123.mp4",
        created_at: "2024-01-01T00:00:00Z",
        is_saved: false
      };

      mockReq = {
        user: mockUser,
        body: {
          original_text: "Hello world",
          gloss_sequence: ["HELLO", "WORLD"],
          emotion: "Happy",
          video_url: "https://storage.supabase.co/merged_123.mp4"
        }
      };

      mockSupabase.schema().from().insert().select().single.mockResolvedValue({
        data: mockMessage,
        error: null
      });

      await MessageController.saveMessage(mockReq, mockRes);

      expect(mockSupabase.schema).toHaveBeenCalledWith("coredevs");
      expect(mockSupabase.from).toHaveBeenCalledWith("messages");
      expect(mockSupabase.insert).toHaveBeenCalledWith([
        {
          user_id: 1,
          original_text: "Hello world",
          gloss_sequence: ["HELLO", "WORLD"],
          emotion: "Happy",
          video_url: "https://storage.supabase.co/merged_123.mp4"
        }
      ]);
      expect(mockRes.status).toHaveBeenCalledWith(201);
      expect(mockRes.json).toHaveBeenCalledWith(mockMessage);
    });

    test("should save message without video_url (null)", async () => {
      const mockUser = { id: 1 };
      const mockMessage = {
        id: 1,
        user_id: 1,
        original_text: "Hello world",
        gloss_sequence: ["HELLO", "WORLD"],
        emotion: "",
        video_url: null,
        created_at: "2024-01-01T00:00:00Z",
        is_saved: false
      };

      mockReq = {
        user: mockUser,
        body: {
          original_text: "Hello world",
          gloss_sequence: ["HELLO", "WORLD"],
          emotion: "",
          video_url: null
        }
      };

      mockSupabase.schema().from().insert().select().single.mockResolvedValue({
        data: mockMessage,
        error: null
      });

      await MessageController.saveMessage(mockReq, mockRes);

      expect(mockSupabase.insert).toHaveBeenCalledWith([
        {
          user_id: 1,
          original_text: "Hello world",
          gloss_sequence: ["HELLO", "WORLD"],
          emotion: "",
          video_url: null
        }
      ]);
      expect(mockRes.status).toHaveBeenCalledWith(201);
    });

    test("should save message without emotion (default to empty string)", async () => {
      const mockUser = { id: 1 };
      const mockMessage = {
        id: 1,
        user_id: 1,
        original_text: "Hello world",
        gloss_sequence: ["HELLO", "WORLD"],
        emotion: "",
        video_url: null,
        created_at: "2024-01-01T00:00:00Z",
        is_saved: false
      };

      mockReq = {
        user: mockUser,
        body: {
          original_text: "Hello world",
          gloss_sequence: ["HELLO", "WORLD"]
          // emotion is omitted
        }
      };

      mockSupabase.schema().from().insert().select().single.mockResolvedValue({
        data: mockMessage,
        error: null
      });

      await MessageController.saveMessage(mockReq, mockRes);

      expect(mockSupabase.insert).toHaveBeenCalledWith([
        {
          user_id: 1,
          original_text: "Hello world",
          gloss_sequence: ["HELLO", "WORLD"],
          emotion: "",
          video_url: null
        }
      ]);
    });

    test("should return 400 if original_text is missing", async () => {
      mockReq = {
        user: { id: 1 },
        body: {
          gloss_sequence: ["HELLO", "WORLD"]
          // missing original_text
        }
      };

      await MessageController.saveMessage(mockReq, mockRes);

      expect(mockRes.status).toHaveBeenCalledWith(400);
      expect(mockRes.json).toHaveBeenCalledWith({ error: "Missing fields" });
      expect(mockSupabase.insert).not.toHaveBeenCalled();
    });

    test("should return 400 if gloss_sequence is missing", async () => {
      mockReq = {
        user: { id: 1 },
        body: {
          original_text: "Hello world"
          // missing gloss_sequence
        }
      };

      await MessageController.saveMessage(mockReq, mockRes);

      expect(mockRes.status).toHaveBeenCalledWith(400);
      expect(mockRes.json).toHaveBeenCalledWith({ error: "Missing fields" });
      expect(mockSupabase.insert).not.toHaveBeenCalled();
    });

    test("should handle database error gracefully", async () => {
      const mockUser = { id: 1 };
      const consoleErrorSpy = vi.spyOn(console, "error").mockImplementation(() => {});

      mockReq = {
        user: mockUser,
        body: {
          original_text: "Hello world",
          gloss_sequence: ["HELLO", "WORLD"],
          emotion: "Happy"
        }
      };

      mockSupabase.schema().from().insert().select().single.mockResolvedValue({
        data: null,
        error: new Error("Database connection failed")
      });

      await MessageController.saveMessage(mockReq, mockRes);

      expect(consoleErrorSpy).toHaveBeenCalledWith("Save message error:", expect.any(Error));
      expect(mockRes.status).toHaveBeenCalledWith(500);
      expect(mockRes.json).toHaveBeenCalledWith({ error: "Failed to save message" });

      consoleErrorSpy.mockRestore();
    });
  });

  describe("getMessages", () => {
    test("should return all messages for a user", async () => {
      const mockUser = { id: 1 };
      const mockMessages = [
        {
          id: 1,
          user_id: 1,
          original_text: "Hello world",
          gloss_sequence: ["HELLO", "WORLD"],
          emotion: "Happy",
          video_url: "https://storage.supabase.co/video1.mp4",
          created_at: "2024-01-01T00:00:00Z",
          is_saved: true
        },
        {
          id: 2,
          user_id: 1,
          original_text: "Good morning",
          gloss_sequence: ["GOOD", "MORNING"],
          emotion: "",
          video_url: null,
          created_at: "2024-01-02T00:00:00Z",
          is_saved: false
        }
      ];

      mockReq = {
        user: mockUser
      };

      mockSupabase.schema().from().select().eq().order.mockResolvedValue({
        data: mockMessages,
        error: null
      });

      await MessageController.getMessages(mockReq, mockRes);

      expect(mockSupabase.schema).toHaveBeenCalledWith("coredevs");
      expect(mockSupabase.from).toHaveBeenCalledWith("messages");
      expect(mockSupabase.select).toHaveBeenCalledWith("*");
      expect(mockSupabase.eq).toHaveBeenCalledWith("user_id", 1);
      expect(mockSupabase.order).toHaveBeenCalledWith("created_at", { ascending: false });
      expect(mockRes.json).toHaveBeenCalledWith(mockMessages);
    });

    test("should return empty array if user has no messages", async () => {
      const mockUser = { id: 1 };

      mockReq = {
        user: mockUser
      };

      mockSupabase.schema().from().select().eq().order.mockResolvedValue({
        data: [],
        error: null
      });

      await MessageController.getMessages(mockReq, mockRes);

      expect(mockRes.json).toHaveBeenCalledWith([]);
    });

    test("should handle database error when fetching messages", async () => {
      const mockUser = { id: 1 };
      const consoleErrorSpy = vi.spyOn(console, "error").mockImplementation(() => {});

      mockReq = {
        user: mockUser
      };

      mockSupabase.schema().from().select().eq().order.mockResolvedValue({
        data: null,
        error: new Error("Database query failed")
      });

      await MessageController.getMessages(mockReq, mockRes);

      expect(consoleErrorSpy).toHaveBeenCalledWith("Fetch messages error:", expect.any(Error));
      expect(mockRes.status).toHaveBeenCalledWith(500);
      expect(mockRes.json).toHaveBeenCalledWith({ error: "Failed to fetch messages" });

      consoleErrorSpy.mockRestore();
    });

    test("should return messages ordered by created_at descending", async () => {
      const mockUser = { id: 1 };
      const mockMessages = [
        { id: 3, created_at: "2024-01-03T00:00:00Z" },
        { id: 2, created_at: "2024-01-02T00:00:00Z" },
        { id: 1, created_at: "2024-01-01T00:00:00Z" }
      ];

      mockReq = {
        user: mockUser
      };

      mockSupabase.schema().from().select().eq().order.mockResolvedValue({
        data: mockMessages,
        error: null
      });

      await MessageController.getMessages(mockReq, mockRes);

      expect(mockSupabase.order).toHaveBeenCalledWith("created_at", { ascending: false });
      expect(mockRes.json).toHaveBeenCalledWith(mockMessages);
    });

    test("should include video_url in returned messages", async () => {
      const mockUser = { id: 1 };
      const mockMessages = [
        {
          id: 1,
          original_text: "Test with video",
          video_url: "https://storage.supabase.co/test.mp4",
          gloss_sequence: ["TEST"]
        }
      ];

      mockReq = {
        user: mockUser
      };

      mockSupabase.schema().from().select().eq().order.mockResolvedValue({
        data: mockMessages,
        error: null
      });

      await MessageController.getMessages(mockReq, mockRes);

      expect(mockRes.json).toHaveBeenCalledWith(mockMessages);
      const calledWith = mockRes.json.mock.calls[0][0];
      expect(calledWith[0].video_url).toBe("https://storage.supabase.co/test.mp4");
    });
  });
});