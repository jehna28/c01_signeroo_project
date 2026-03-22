import { describe, expect, test, vi, beforeEach } from "vitest";
import { markSaved, getSavedTranslations, getRecentTranslations, deleteSavedTranslation } from "./saved-translations";

const mockFetch = vi.fn();
global.fetch = mockFetch;

describe("SavedTranslations API", () => {
    const mockToken = "jwt-token-123";
    const API_BASE_URL = "http://localhost:3000";

    beforeEach(() => {
        vi.clearAllMocks();
    });

    describe("markSaved", () => {
        test("should successfully mark a translation as saved", async () => {
            const mockResponse = { 
                id: 1, 
                user_id: 1,
                original_text: "Hello",
                gloss_sequence: [],
                emotion: "happy",
                video_url: "https://translationVideo/video.mp4",
                is_saved: true,
                created_at: "2026-03-13T21:20:06.044459+00:00"
            };

            mockFetch.mockResolvedValueOnce({
                ok: true,
                json: () => Promise.resolve(mockResponse)
            });

            const result = await markSaved(mockResponse.id, mockToken);
            expect(mockFetch).toHaveBeenCalledWith(`${API_BASE_URL}/saved-translation/save`, {
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${mockToken}`,
                },
                body: JSON.stringify({ 
                    message_id: mockResponse.id
                }),
            });
            expect(result).toEqual(mockResponse);
        });

        test("should throw error when markSaved fails with 400", async () => {
            const messageId = null;
            const errorResponse = { error: "Missing messageId" };
    
            mockFetch.mockResolvedValueOnce({
                ok: false,
                status: 400,
                json: () => Promise.resolve(errorResponse)
            });

            await expect(markSaved(messageId, mockToken)).rejects.toThrow(
                "Missing messageId"
            );
        });

        test("should throw error when markSaved fails with 500", async () => {
            const messageId = 1;
            const errorResponse = { error: "Failed to save translation in database" };
    
            mockFetch.mockResolvedValueOnce({
                ok: false,
                status: 500,
                json: () => Promise.resolve(errorResponse)
            });

            await expect(markSaved(messageId, mockToken)).rejects.toThrow(
                "Failed to save translation in database" 
            );
        });
    });

    describe("getSavedTranslations", () => {
        test("should successfully fetch saved translations", async () => {
            const mockResponse = [
                { 
                    id: 1, 
                    user_id: 1,
                    original_text: "Hello",
                    gloss_sequence: [],
                    emotion: "happy",
                    video_url: "https://translationVideo/video.mp4",
                    is_saved: true,
                    created_at: "2026-03-13T21:20:06.044459+00:00"
                },
                { 
                    id: 2, 
                    user_id: 1,
                    original_text: "Goodbye",
                    gloss_sequence: [],
                    emotion: "happy",
                    video_url: "https://translationVideo1/video.mp4",
                    is_saved: true,
                    created_at: "2026-03-13T23:18:06.044459+00:00"
                }
            ];

            mockFetch.mockResolvedValueOnce({
                ok: true,
                json: () => Promise.resolve(mockResponse)
            });

            const result = await getSavedTranslations(mockToken);
            expect(mockFetch).toHaveBeenCalledWith(`${API_BASE_URL}/saved-translation/saved`, {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${mockToken}`,
                },
            });
            expect(result).toEqual(mockResponse);
        });

        test("should throw error when getSavedTranslations fails with 500", async () => {
            const errorResponse = { error: "Failed to fetch saved messages" };
    
            mockFetch.mockResolvedValueOnce({
                ok: false,
                status: 500,
                json: () => Promise.resolve(errorResponse)
            });

            await expect(getSavedTranslations(mockToken)).rejects.toThrow(
                "Failed to fetch saved messages"
            );
        });
    });

    describe("getRecentTranslations", () => {
        test("should successfully fetch recent translations", async () => {
            const mockResponse = [
                { 
                    id: 3, 
                    user_id: 1,
                    original_text: "How are you?",
                    gloss_sequence: [],
                    emotion: "happy",
                    video_url: "https://translationVideo3/video.mp4",
                    is_saved: false,
                    created_at: "2026-03-22T09:15:00.000000+00:00"
                },
                { 
                    id: 4, 
                    user_id: 1,
                    original_text: "Good night!",
                    gloss_sequence: ["GOOD","NIGHT"],
                    emotion: "happy",
                    video_url: "https://translationVideo4/video.mp4",
                    is_saved: true,
                    created_at: "2026-03-22T11:18:06.044459+00:00"
                }
            ];

            mockFetch.mockResolvedValueOnce({
                ok: true,
                json: () => Promise.resolve(mockResponse)
            });

            const result = await getRecentTranslations(mockToken);
            expect(mockFetch).toHaveBeenCalledWith(`${API_BASE_URL}/saved-translation/recent`, {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${mockToken}`,
                },
            });
            expect(result).toEqual(mockResponse);
        });

        test("should throw error when getRecentTranslations fails with 500", async () => {
            const errorResponse = { error: "Failed to fetch recent messages" };
    
            mockFetch.mockResolvedValueOnce({
                ok: false,
                status: 500,
                json: () => Promise.resolve(errorResponse)
            });

            await expect(getRecentTranslations(mockToken)).rejects.toThrow(
                "Failed to fetch recent messages"
            );
        });
    })

    describe("deleteSavedTranslation", () => {
        test("should successfully unsave a saved translation", async () => {
            const mockResponse = { 
                id: 1, 
                user_id: 1,
                original_text: "Hello",
                gloss_sequence: [],
                emotion: "happy",
                video_url: "https://translationVideo/video.mp4",
                is_saved: false,
                created_at: "2026-03-13T21:20:06.044459+00:00"
            };

            mockFetch.mockResolvedValueOnce({
                ok: true,
                json: () => Promise.resolve(mockResponse)
            });

            const result = await deleteSavedTranslation(mockResponse.id, mockToken);
            expect(mockFetch).toHaveBeenCalledWith(`${API_BASE_URL}/saved-translation/delete/${mockResponse.id}`, {
                method: "DELETE",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${mockToken}`,
                },
            });
            expect(result).toEqual(mockResponse);
        });

        test("should throw error when deleteSavedTranslation fails with 400", async () => {
            const messageId = null;
            const errorResponse = { error: "Missing messageId" };
    
            mockFetch.mockResolvedValueOnce({
                ok: false,
                status: 400,
                json: () => Promise.resolve(errorResponse)
            });

            await expect(deleteSavedTranslation(messageId, mockToken)).rejects.toThrow(
                "Missing messageId"
            );
        });

        test("should throw error when deleteSavedTranslation fails with 500", async () => {
            const messageId = 1;
            const errorResponse = { error: "Failed to delete saved message" };
    
            mockFetch.mockResolvedValueOnce({
                ok: false,
                status: 500,
                json: () => Promise.resolve(errorResponse)
            });

            await expect(deleteSavedTranslation(messageId, mockToken)).rejects.toThrow(
                "Failed to delete saved message"
            );
        });
    });
});