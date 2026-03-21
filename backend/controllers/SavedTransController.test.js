import {describe, test , expect, beforeEach, vi } from "vitest";
import SavedTransController from "./SavedTransController";
import supabase from '../supabase.js';

const createMockRes = () => {
  const res = {};
  res.status = vi.fn().mockReturnValue(res);
  res.json = vi.fn().mockReturnValue(res);
  return res;
};

// it mocks the supabase
vi.mock('../supabase.js', () => ({
    default: {
        schema: vi.fn().mockReturnThis(),
        from: vi.fn().mockReturnThis(),
        update: vi.fn().mockReturnThis(),
        eq: vi.fn().mockReturnThis(),
        select: vi.fn().mockReturnThis(),
        single: vi.fn(),
        order: vi.fn().mockReturnThis(),
        gte: vi.fn().mockReturnThis(),
    }
}));

// unit test cases for Controller
describe("SavedTransController", () => {
    let mockSupabase, req, res;

    beforeEach(() => {
        req = {
            user: { id: 24 }
        };
        res = createMockRes();
        vi.clearAllMocks();
        mockSupabase = supabase; 
    });

    describe("markSavedTranslation", () => {
        test("returns 200 on marking a translation as saved", async () => {
            req.body = { message_id: 148 };
            mockSupabase.single.mockResolvedValue({
                data: {id: 148, is_saved: true} ,
                error: null
            });
            await SavedTransController.markSavedTranslation(req, res);

            // assertions
            expect(mockSupabase.schema).toHaveBeenCalledWith("coredevs");
            expect(mockSupabase.from).toHaveBeenCalledWith("messages");
            expect(mockSupabase.update).toHaveBeenCalledWith({ is_saved: true });
            expect(mockSupabase.eq).toHaveBeenCalledWith("user_id", 24);
            expect(mockSupabase.eq).toHaveBeenCalledWith("id", 148);
            expect(mockSupabase.select).toHaveBeenCalled();
            expect(mockSupabase.single).toHaveBeenCalled();
            expect(res.status).toHaveBeenCalledWith(200);
            expect(res.json).toHaveBeenCalledWith({ id: 148, is_saved: true });
        });

        test("returns 400 on missing message Id", async () => {
            req.body = {};
            await SavedTransController.markSavedTranslation(req, res);
            expect(mockSupabase.update).not.toHaveBeenCalled();
            expect(res.status).toHaveBeenCalledWith(400);
            expect(res.json).toHaveBeenCalledWith({error: "Missing messageId"});
        });

        test("returns 500 on failure to save a translation", async () => {
            req.body = { message_id: 148 };
            mockSupabase.single.mockResolvedValue({
                data: null,
                error: new Error("failure to store in DB")
            });
            await SavedTransController.markSavedTranslation(req, res);
            expect(mockSupabase.update).toHaveBeenCalledWith({ is_saved: true });
            expect(res.status).toHaveBeenCalledWith(500);
            expect(res.json).toHaveBeenCalledWith({error: "Failed to save translation in database"});
        });
    });

    describe("deleteSavedMessage", () => {
        beforeEach(() => {
            req.params = { id: 148 };
        });

        test("returns 200 on deleting a saved translation", async () => {
            mockSupabase.single.mockResolvedValue({
                data: { id: 148, is_saved: false },
                error: null
            });
            await SavedTransController.deleteSavedMessage(req, res);

            expect(mockSupabase.schema).toHaveBeenCalledWith("coredevs");
            expect(mockSupabase.from).toHaveBeenCalledWith("messages");
            expect(mockSupabase.update).toHaveBeenCalledWith({ is_saved: false });
            expect(mockSupabase.eq).toHaveBeenCalledWith("user_id", 24);
            expect(mockSupabase.eq).toHaveBeenCalledWith("id", 148);
            expect(mockSupabase.select).toHaveBeenCalled();
            expect(mockSupabase.single).toHaveBeenCalled();
            expect(res.status).toHaveBeenCalledWith(200);
            expect(res.json).toHaveBeenCalledWith({ id: 148, is_saved: false })
        });

        test("returns 400 on missing message Id", async () => {
            req.params = {};
            await SavedTransController.deleteSavedMessage(req, res);
            expect(mockSupabase.update).not.toHaveBeenCalled();
            expect(res.status).toHaveBeenCalledWith(400);
            expect(res.json).toHaveBeenCalledWith({error: "Missing messageId"});
        });

        test("returns 500 on failure to delete saved translation", async () => {
            mockSupabase.single.mockResolvedValue({
                data: null,
                error: new Error("failure to delete in DB")
            });
            await SavedTransController.deleteSavedMessage(req, res);
            expect(mockSupabase.update).toHaveBeenCalledWith({ is_saved: false });
            expect(res.status).toHaveBeenCalledWith(500);
            expect(res.json).toHaveBeenCalledWith({error: "Failed to delete saved message" });
        });
    });

    describe("getSavedMessages", () => {
        test("returns 200 on retrieving users saved messages", async () => {
            mockSupabase.order.mockResolvedValue({
                data: [{ id: 24, is_saved: true }],
                error: null
            });
            await SavedTransController.getSavedMessages(req, res);

            expect(mockSupabase.schema).toHaveBeenCalledWith("coredevs");
            expect(mockSupabase.from).toHaveBeenCalledWith("messages");
            expect(mockSupabase.select).toHaveBeenCalledWith("*");
            expect(mockSupabase.eq).toHaveBeenCalledWith("user_id", 24);
            expect(mockSupabase.eq).toHaveBeenCalledWith("is_saved", true);
            expect(mockSupabase.order).toHaveBeenCalledWith("created_at", { ascending: false });
            expect(res.status).toHaveBeenCalledWith(200);
            expect(res.json).toHaveBeenCalledWith([{ id: 24, is_saved: true }]);
        });

        test("returns 200 with an empty array on no saved messages", async () => {
            mockSupabase.order.mockResolvedValue({
                data: [],
                error: null
            });
            await SavedTransController.getSavedMessages(req, res);
            expect(res.status).toHaveBeenCalledWith(200);
            expect(res.json).toHaveBeenCalledWith([]);
        });

        test("returns 500 on failure to fetch saved messages(with video translations)", async() => {
            mockSupabase.order.mockResolvedValue({
                data: null,
                error: new Error("failure to fetch messages from DB")
            });
            await SavedTransController.getSavedMessages(req, res);
            expect(res.status).toHaveBeenCalledWith(500);
            expect(res.json).toHaveBeenCalledWith({ error: "Failed to fetch saved messages" });
        });
    });

    describe("getRecentMessages", () => {
        test("returns 200 on retrieving users recent messages", async () => {
            mockSupabase.order.mockResolvedValue({
                data: [{ id: 24 }],
                error: null
            });
            await SavedTransController.getRecentMessages(req, res);

            expect(mockSupabase.schema).toHaveBeenCalledWith("coredevs");
            expect(mockSupabase.from).toHaveBeenCalledWith("messages");
            expect(mockSupabase.select).toHaveBeenCalledWith("*");
            expect(mockSupabase.eq).toHaveBeenCalledWith("user_id", 24);
            expect(mockSupabase.gte).toHaveBeenCalled();
            expect(mockSupabase.order).toHaveBeenCalledWith("created_at", { ascending: false });
            expect(res.status).toHaveBeenCalledWith(200);
            expect(res.json).toHaveBeenCalledWith([{ id: 24 }]);
        });

        test("returns 200 with an empty array on no recent messages", async () => {
            mockSupabase.order.mockResolvedValue({
                data: [],
                error: null
            });
            await SavedTransController.getRecentMessages(req, res);
            expect(res.status).toHaveBeenCalledWith(200);
            expect(res.json).toHaveBeenCalledWith([]);
        });

        test("returns 500 on failure to fetch recent messages(with video translations)", async() => {
            mockSupabase.order.mockResolvedValue({
                data: null,
                error: new Error("failure to fetch messages from DB")
            });
            await SavedTransController.getRecentMessages(req, res);
            expect(res.status).toHaveBeenCalledWith(500);
            expect(res.json).toHaveBeenCalledWith({ error: "Failed to fetch recent messages" });
        });
    });
});
