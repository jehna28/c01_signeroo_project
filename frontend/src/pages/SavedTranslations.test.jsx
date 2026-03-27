import { describe, expect, test, vi, beforeEach } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import SavedTranslations from "./SavedTranslations";
import { BrowserRouter } from "react-router-dom";
import * as savedTransApi from "../api/saved-translations";

vi.mock("../api/saved-translations", () => ({
    markSaved : vi.fn(),
    getSavedTranslations: vi.fn(),
    getRecentTranslations: vi.fn(),
    deleteSavedTranslation: vi.fn()
}));

vi.mock("../assets/help.svg", () => ({
    default: "help-icon.png"
}));

const renderWithRouter = (component) => {
  return render(<BrowserRouter>{component}</BrowserRouter>);
};

describe("SavedTranslations Page", () => {
    const mockToken = "jwt-token-123";

    beforeEach(() => {
        vi.clearAllMocks();
    });

    test("should fetch recent translations", async () => {
        const recentData = [
            { 
                id: 1, 
                original_text: "Hello", 
                created_at: "2026-03-21T23:45:32.000000+00:00", 
                is_saved: false, 
                video_url: "https://translationVideo/video.mp4"
            },
            { 
                id: 2, 
                original_text: "Goodnight", 
                created_at: "2026-03-21T22:35:32.000000+00:00", 
                is_saved: false, 
                video_url: "https://translationVideo1/video.mp4" 
            }
        ];

        savedTransApi.getRecentTranslations.mockResolvedValueOnce(recentData);
        savedTransApi.getSavedTranslations.mockResolvedValue([]);
        
        renderWithRouter(<SavedTranslations token={mockToken} />);
        await waitFor(() => {
            expect(screen.getByText("Hello")).toBeInTheDocument();
            expect(screen.getByText("Goodnight")).toBeInTheDocument();
        });
    });

    test("should handle error when fetching recent and saved translations", async () => {
        savedTransApi.getRecentTranslations.mockRejectedValueOnce(new Error("Error fetching recent translations"));
        savedTransApi.getSavedTranslations.mockRejectedValueOnce(new Error("Error fetching saved translations"));
        
        renderWithRouter(<SavedTranslations token={mockToken} />);
        await waitFor(() => {
            expect(screen.getByText("Error fetching saved translations")).toBeInTheDocument();
        });
    });

    test("should fetch saved translations", async () => {
        const savedData = [
            { 
                id: 3, 
                original_text: "GoodBye", 
                created_at: "2026-03-13T22:20:06.044459+00:00", 
                is_saved: true, 
                video_url: "https://SavedtranslationVideo/video.mp4" 
            },
            { 
                id: 4, 
                original_text: "Good Afternoon", 
                created_at: "2026-03-21T23:48:35.000000+00:00", 
                is_saved: true, 
                video_url: "https://SavedtranslationVideo1/video.mp4" 
            },
        ];

        savedTransApi.getRecentTranslations.mockResolvedValue([]);
        savedTransApi.getSavedTranslations.mockResolvedValueOnce(savedData);

        renderWithRouter(<SavedTranslations token={mockToken} />);
        fireEvent.click(screen.getByRole("button", { name: "Saved" }));
        await waitFor(() => {
            expect(screen.getByText("Good Afternoon")).toBeInTheDocument();
            expect(screen.getByText("GoodBye")).toBeInTheDocument();
        });
    });

    test("should handle empty data for recent translations", async () => {
        savedTransApi.getRecentTranslations.mockResolvedValueOnce([]);

        renderWithRouter(<SavedTranslations token={mockToken} />);
        await waitFor(() => {
            expect(screen.getByText("No Recent translations available")).toBeInTheDocument();
        });
    });

    test("should handle empty data for saved translations", async () => {
        savedTransApi.getSavedTranslations.mockResolvedValueOnce([]);

        renderWithRouter(<SavedTranslations token={mockToken} />);
        fireEvent.click(screen.getByRole("button", { name: "Saved" }));
        await waitFor(() => {
            expect(screen.getByText("No Saved translations available")).toBeInTheDocument();
        });
    });

    test("should call handleSave when save button is clicked", async () => {
        const recentUnsavedData = { 
            id: 1, 
            original_text: "Hello", 
            created_at: "2026-03-21T23:45:32.000000+00:00", 
            is_saved: false, 
            video_url: "https://translationVideo/video.mp4" 
        };
        const savedData = { 
            id: 1, 
            original_text: "Hello", 
            created_at: "2026-03-21T23:45:32.000000+00:00", 
            is_saved: true, 
            video_url: "https://translationVideo/video.mp4" 
        };
        
        savedTransApi.getRecentTranslations.mockResolvedValue([recentUnsavedData]);
        savedTransApi.getSavedTranslations.mockResolvedValue([]);
        savedTransApi.markSaved.mockResolvedValue(savedData);

        renderWithRouter(<SavedTranslations token={mockToken} />);
        await waitFor(() => {
            expect(screen.getByText("Hello")).toBeInTheDocument();
        });

        fireEvent.click(screen.getByRole("img", { name: "Bookmark icon" }));
        await waitFor(() => {
            expect(savedTransApi.markSaved).toHaveBeenCalledWith(recentUnsavedData.id, mockToken);
        });
    });

    test("should handle error when marking translation as saved", async () => {
        const recentUnsavedData = { 
            id: 1, 
            original_text: "Hello", 
            created_at: "2026-03-21T23:45:32.000000+00:00", 
            is_saved: false, 
            video_url: "https://translationVideo/video.mp4" 
        };

        savedTransApi.getRecentTranslations.mockResolvedValue([recentUnsavedData]);
        savedTransApi.getSavedTranslations.mockResolvedValue([]);
        savedTransApi.markSaved.mockRejectedValueOnce(new Error("Error marking translation as saved"));
        
        renderWithRouter(<SavedTranslations token={mockToken} />);
        await waitFor(() => {
            expect(screen.getByText("Hello")).toBeInTheDocument();
        });

        fireEvent.click(screen.getByRole("img", { name: "Bookmark icon" }));
        await waitFor(() => {
            expect(screen.getByText("Error marking translation as saved")).toBeInTheDocument();
        });
    });

    test("should call handleDelete when save button is clicked again on saved messages", async () => {
        const savedData = { 
            id: 3, 
            original_text: "GoodBye", 
            created_at: "2026-03-13T22:20:06.044459+00:00", 
            is_saved: true, 
            video_url: "https://SavedtranslationVideo/video.mp4" 
        };
        const unsavedData = { 
            id: 3, 
            original_text: "GoodBye", 
            created_at: "2026-03-13T22:20:06.044459+00:00", 
            is_saved: false, 
            video_url: "https://SavedtranslationVideo/video.mp4" 
        };
        
        savedTransApi.getRecentTranslations.mockResolvedValue([]);
        savedTransApi.getSavedTranslations.mockResolvedValueOnce([savedData]);
        savedTransApi.deleteSavedTranslation.mockResolvedValue(unsavedData);

        renderWithRouter(<SavedTranslations token={mockToken} />);
        fireEvent.click(screen.getByRole("button", { name: "Saved" }));
        await waitFor(() => {
            expect(screen.getByText("GoodBye")).toBeInTheDocument();
        });

        fireEvent.click(screen.getByRole("img", { name: "Bookmark icon" }));
        await waitFor(() => {
            expect(savedTransApi.deleteSavedTranslation).toHaveBeenCalledWith(savedData.id, mockToken);
        });
    });

    test("should handle error when unsaving translation", async () => {
        const savedData = { 
            id: 3, 
            original_text: "GoodBye", 
            created_at: "2026-03-13T22:20:06.044459+00:00", 
            is_saved: true, 
            video_url: "https://SavedtranslationVideo/video.mp4" 
        };

        savedTransApi.getRecentTranslations.mockResolvedValue([]);
        savedTransApi.getSavedTranslations.mockResolvedValue([savedData]);
        savedTransApi.deleteSavedTranslation.mockRejectedValueOnce(new Error("Error unsaving saved translation"));

        renderWithRouter(<SavedTranslations token={mockToken} />);
        fireEvent.click(screen.getByRole("button", { name: "Saved" }));
        await waitFor(() => {
            expect(screen.getByText("GoodBye")).toBeInTheDocument();
        });

        fireEvent.click(screen.getByRole("img", { name: "Bookmark icon" }));
        await waitFor(() => {
            expect(screen.getByText("Error unsaving saved translation")).toBeInTheDocument();
        });
    });
});
