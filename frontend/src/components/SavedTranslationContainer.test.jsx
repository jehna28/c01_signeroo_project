import { describe, expect, test, vi, beforeEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import SavedTranslationContainer from "./SavedTranslationContainer";

const mockNavigate = vi.fn();
vi.mock("react-router-dom", async () => ({
    useNavigate: () => mockNavigate,
}));

vi.mock("../assets/Bookmark.svg", () => ({
    default: "bookmark-icon.svg"
}));

vi.mock("../assets/bookmark_filled.svg", () => ({
    default: "bookmark-filled-icon.svg"
}));

vi.mock("../assets/Play circle.svg", () => ({
    default: "play-icon.svg" 
}));

describe("SavedTranslationContainer", () => {
    const mockHandleSave = vi.fn();
    const mockHandleDelete = vi.fn();

    beforeEach(() => {
        vi.clearAllMocks();
    });

    test("should render translation original message and date", () => {
        const translation = {
            id: 1,
            original_text: "GoodBye",
            created_at: "2026-03-25T21:20:06.044459+00:00",
            is_saved: false
        };
        render(
            <SavedTranslationContainer
                translation={translation}
                handleSave={mockHandleSave}
                handleDelete={mockHandleDelete}
            />
        );
        expect(screen.getByText("GoodBye")).toBeInTheDocument();
        expect(screen.getByText("Mar 25, 2026")).toBeInTheDocument();
        expect(screen.getByText(/\(\d+[dhm] ago\)/)).toBeInTheDocument();
    });

    test("should show unfilled Bookmark for unsaved Translations", () => {
        const translation = {
            id: 1,
            original_text: "GoodBye",
            created_at: "2026-03-13T21:20:06.044459+00:00",
            is_saved: false
        };
        render(
            <SavedTranslationContainer
                translation={translation}
                handleSave={mockHandleSave}
                handleDelete={mockHandleDelete}
            />
        );
        const bookmarkIcon = screen.getByRole("img", { name: "Bookmark icon" });
        expect(bookmarkIcon).toHaveAttribute("src", "bookmark-icon.svg");
    });

    test("should show filled Bookmark for saved Translations", () => {
        const translation = {
            id: 2,
            original_text: "Good Night",
            created_at: "2026-02-14T21:20:06.044459+00:00",
            is_saved: true
        };
        render(
            <SavedTranslationContainer
                translation={translation}
                handleSave={mockHandleSave}
                handleDelete={mockHandleDelete}
            />
        );
        const bookmarkIcon = screen.getByRole("img", { name: "Bookmark icon" });
        expect(bookmarkIcon).toHaveAttribute("src", "bookmark-filled-icon.svg");
    });

    test("should call handleSave when unfilled bookmark is clicked for unsaved translation", () => {
        const translation = {
            id: 1,
            original_text: "GoodBye",
            created_at: "2026-03-13T21:20:06.044459+00:00",
            is_saved: false
        };
        render(
            <SavedTranslationContainer
                translation={translation}
                handleSave={mockHandleSave}
                handleDelete={mockHandleDelete}
            />
        );
        const bookmarkIcon = screen.getByRole("img", { name: "Bookmark icon" });
        fireEvent.click(bookmarkIcon);
        expect(mockHandleSave).toHaveBeenCalledWith(translation.id);
        expect(mockHandleDelete).not.toHaveBeenCalled();
    })

    test("should call handleDelete when filled bookmark is clicked for saved translation", () => {
        const translation = {
            id: 2,
            original_text: "Good Night",
            created_at: "2026-02-14T21:20:06.044459+00:00",
            is_saved: true
        };
        render(
            <SavedTranslationContainer
                translation={translation}
                handleSave={mockHandleSave}
                handleDelete={mockHandleDelete}
            />
        );
        const bookmarkIcon = screen.getByRole("img", { name: "Bookmark icon" });
        fireEvent.click(bookmarkIcon);
        expect(mockHandleDelete).toHaveBeenCalledWith(translation.id);
        expect(mockHandleSave).not.toHaveBeenCalled();
    });

    test("should navigate to translation page when play-icon is clicked", () => {
        const translation = {
            id: 2,
            original_text: "Good Night",
            created_at: "2026-02-14T21:20:06.044459+00:00",
            is_saved: true,
            video_url: "https://translationVideo/video.mp4"
        };
        render(
            <SavedTranslationContainer
                translation={translation}
                handleSave={mockHandleSave}
                handleDelete={mockHandleDelete}
            />
        );
        const playIcon = screen.getByRole("img", {name: "Play icon"});
        fireEvent.click(playIcon);
        expect(mockNavigate).toHaveBeenCalledWith("/translation", {
            state: {
                videoUrl: translation.video_url,
                text: translation.original_text,
                from_saved: true,
            },
        });
    });
});