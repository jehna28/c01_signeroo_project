import { useContext } from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { CommonPhraseContext, CommonPhraseProvider } from './CommonPhraseContext.jsx';
import { fetchCategories, fetchPhrasesByCategory } from '../api/common-phrases.js';

vi.mock('../api/common-phrases.js', () => ({
	fetchCategories: vi.fn(),
	fetchPhrasesByCategory: vi.fn()
}));

function ContextProbe() {
	const { categories, commonPhrases } = useContext(CommonPhraseContext);

	return (
		<>
			<pre data-testid="categories">{JSON.stringify(categories)}</pre>
			<pre data-testid="common-phrases">{JSON.stringify(commonPhrases)}</pre>
		</>
	);
}

function renderProvider() {
	return render(
		<CommonPhraseProvider>
			<ContextProbe />
		</CommonPhraseProvider>
	);
}

describe('CommonPhraseProvider', () => {
	beforeEach(() => {
		vi.clearAllMocks();
	});

	it('loads categories and phrases into context on mount', async () => {
		const categories = [{ category: 'Emergency' }, { category: 'Travel' }];
		const emergencyPhrases = [{ phrase: 'Call an ambulance' }];
		const travelPhrases = [{ phrase: 'Where is the station?' }];

		fetchCategories.mockResolvedValue(categories);
		fetchPhrasesByCategory.mockImplementation((category) => {
			if (category === 'Emergency') return Promise.resolve(emergencyPhrases);
			if (category === 'Travel') return Promise.resolve(travelPhrases);
			return Promise.resolve([]);
		});

		renderProvider();

		await waitFor(() => {
			expect(fetchCategories).toHaveBeenCalledTimes(1);
			expect(fetchPhrasesByCategory).toHaveBeenCalledTimes(2);
		});

		expect(fetchPhrasesByCategory).toHaveBeenNthCalledWith(1, 'Emergency');
		expect(fetchPhrasesByCategory).toHaveBeenNthCalledWith(2, 'Travel');

		expect(JSON.parse(screen.getByTestId('categories').textContent)).toEqual(categories);
		expect(JSON.parse(screen.getByTestId('common-phrases').textContent)).toEqual({
			Emergency: emergencyPhrases,
			Travel: travelPhrases
		});
	});

	it('keeps empty defaults when no categories are returned', async () => {
		fetchCategories.mockResolvedValue([]);

		renderProvider();

		await waitFor(() => {
			expect(fetchCategories).toHaveBeenCalledTimes(1);
		});

		expect(fetchPhrasesByCategory).not.toHaveBeenCalled();
		expect(JSON.parse(screen.getByTestId('categories').textContent)).toEqual([]);
		expect(JSON.parse(screen.getByTestId('common-phrases').textContent)).toEqual({});
	});

	it('logs an error and preserves safe defaults when loading fails', async () => {
		const loadError = new Error('network failed');
		const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {});

		fetchCategories.mockRejectedValue(loadError);

		renderProvider();

		await waitFor(() => {
			expect(consoleSpy).toHaveBeenCalledWith('Error loading common phrases data:', loadError);
		});

		expect(fetchPhrasesByCategory).not.toHaveBeenCalled();
		expect(JSON.parse(screen.getByTestId('categories').textContent)).toEqual([]);
		expect(JSON.parse(screen.getByTestId('common-phrases').textContent)).toEqual({});

		consoleSpy.mockRestore();
	});
});
