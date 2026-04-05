import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import CommonPhrases from './CommonPhrases.jsx';
import { CommonPhraseContext } from '../context/CommonPhraseContext.jsx';
import { getTranslation } from '../services/translation.service.js';

const mockNavigate = vi.fn();

vi.mock('react-router-dom', async () => {
	const actual = await vi.importActual('react-router-dom');
	return {
		...actual,
		useNavigate: () => mockNavigate
	};
});

vi.mock('../services/translation.service.js', () => ({
	getTranslation: vi.fn()
}));

const sampleCategories = [
	{ category: 'Emergency' },
	{ category: 'Travel' },
	{ category: 'Food' }
];

const samplePhrases = {
	Emergency: [
		{ phrase: 'Call an ambulance' },
		{ phrase: 'I need help' }
	],
	Travel: [
		{ phrase: 'Where is the station?' },
		{ phrase: 'How much is a ticket?' }
	],
	Food: []
};

function renderCommonPhrases(contextValue = { categories: sampleCategories, commonPhrases: samplePhrases }) {
	return render(
		<MemoryRouter>
			<CommonPhraseContext.Provider value={contextValue}>
				<CommonPhrases />
			</CommonPhraseContext.Provider>
		</MemoryRouter>
	);
}

describe('CommonPhrases', () => {
	beforeEach(() => {
		vi.clearAllMocks();
	});

	it('renders heading and all categories', () => {
		renderCommonPhrases();

		expect(screen.getByText('Quick Phrases')).toBeInTheDocument();
		expect(screen.getByText('Tap a phrase to instantly translate')).toBeInTheDocument();
		expect(screen.getByRole('button', { name: 'Emergency' })).toBeInTheDocument();
		expect(screen.getByRole('button', { name: 'Travel' })).toBeInTheDocument();
		expect(screen.getByRole('button', { name: 'Food' })).toBeInTheDocument();
	});

	it('auto-selects the first category and shows its phrases', async () => {
		renderCommonPhrases();

		expect(await screen.findByRole('button', { name: 'Call an ambulance' })).toBeInTheDocument();
		expect(screen.getByRole('button', { name: 'I need help' })).toBeInTheDocument();
		expect(screen.queryByRole('button', { name: 'Where is the station?' })).not.toBeInTheDocument();
	});

	it('updates displayed phrases when a different category is selected', async () => {
		const user = userEvent.setup();
		renderCommonPhrases();

		await user.click(screen.getByRole('button', { name: 'Travel' }));

		expect(screen.getByRole('button', { name: 'Where is the station?' })).toBeInTheDocument();
		expect(screen.getByRole('button', { name: 'How much is a ticket?' })).toBeInTheDocument();
		expect(screen.queryByRole('button', { name: 'Call an ambulance' })).not.toBeInTheDocument();
	});

	it('shows loading and navigates with translation data on successful phrase click', async () => {
		const user = userEvent.setup();
		getTranslation.mockResolvedValue({ videoUrl: 'https://video.test/translated.mp4' });
		renderCommonPhrases();

		await user.click(await screen.findByRole('button', { name: 'Call an ambulance' }));

		expect(screen.getByText('Translating...')).toBeInTheDocument();
		await waitFor(() => {
			expect(getTranslation).toHaveBeenCalledWith('Call an ambulance');
			expect(mockNavigate).toHaveBeenCalledWith('/translation', {
				state: {
					videoUrl: 'https://video.test/translated.mp4',
					text: 'Call an ambulance'
				}
			});
		});
	});

	it('shows error dialog and dismisses loading when translation fails', async () => {
		const user = userEvent.setup();
		getTranslation.mockRejectedValue(new Error('translation failed'));
		renderCommonPhrases();

		await user.click(await screen.findByRole('button', { name: 'I need help' }));

		expect(await screen.findByText('Your message was unable to be translated.')).toBeInTheDocument();
		await waitFor(() => {
			expect(screen.queryByText('Translating...')).not.toBeInTheDocument();
		});
		expect(mockNavigate).not.toHaveBeenCalled();
	});

	it('closes the status dialog when close is clicked', async () => {
		const user = userEvent.setup();
		getTranslation.mockRejectedValue(new Error('translation failed'));
		renderCommonPhrases();

		await user.click(await screen.findByRole('button', { name: 'I need help' }));
		expect(await screen.findByText('Your message was unable to be translated.')).toBeInTheDocument();

		await user.click(screen.getByRole('button', { name: 'Close' }));

		expect(screen.queryByText('Your message was unable to be translated.')).not.toBeInTheDocument();
	});

	it('renders safely when categories are empty', () => {
		renderCommonPhrases({ categories: [], commonPhrases: {} });

		expect(screen.getByText('Quick Phrases')).toBeInTheDocument();
		expect(screen.getByText('Tap a phrase to instantly translate')).toBeInTheDocument();
		expect(screen.queryByRole('button', { name: 'Emergency' })).not.toBeInTheDocument();
	});
});
