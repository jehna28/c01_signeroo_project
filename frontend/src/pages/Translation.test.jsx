import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import Translation from './Translation.jsx';

const mockNavigate = vi.fn();
const mockUseLocation = vi.fn();
const mockPageHeader = vi.fn();

vi.mock('react-router-dom', async () => {
	const actual = await vi.importActual('react-router-dom');
	return {
		...actual,
		useNavigate: () => mockNavigate,
		useLocation: () => mockUseLocation()
	};
});

vi.mock('../components/PageHeader.jsx', () => ({
	default: (props) => {
		mockPageHeader(props);
		return <div data-testid="page-header">Mock Header</div>;
	}
}));

vi.mock('../components/BackButton.jsx', () => ({
	default: () => <div data-testid="back-button">Back Button</div>
}));

function setLocationState(state) {
	mockUseLocation.mockReturnValue({ state });
}

describe('Translation', () => {
	beforeEach(() => {
		vi.clearAllMocks();
	});

	it('renders error message when translation data is missing', async () => {
		setLocationState(undefined);

		render(<Translation />);

		expect(await screen.findByText('You must submit text to generate a translation.')).toBeInTheDocument();
		expect(screen.queryByText('Message:')).not.toBeInTheDocument();
		expect(screen.queryByRole('button', { name: 'Translate Another Message →' })).not.toBeInTheDocument();
		expect(screen.queryByRole('video')).not.toBeInTheDocument();
		expect(screen.getByTestId('back-button')).toBeInTheDocument();
	});

	it('renders header with logged-out defaults', () => {
		setLocationState({ videoUrl: 'https://video.test/sample.mp4', text: 'Hello there' });

		render(<Translation />);

		expect(screen.getByTestId('page-header')).toBeInTheDocument();
		expect(mockPageHeader).toHaveBeenCalledWith(
			expect.objectContaining({
				title: 'Signeroo',
				subtitle: 'Generate Sign Language Output!',
				isLoggedIn: false
			})
		);
	});

	it('passes through isLoggedIn prop to header', () => {
		setLocationState({ videoUrl: 'https://video.test/sample.mp4', text: 'Hello there' });

		render(<Translation isLoggedIn />);

		expect(mockPageHeader).toHaveBeenCalledWith(
			expect.objectContaining({
				isLoggedIn: true
			})
		);
	});

	it('renders translation message, video and default action button when state exists', async () => {
		setLocationState({
			videoUrl: 'https://video.test/sample.mp4',
			text: 'Please help me',
			from_saved: false
		});

		render(<Translation />);

		expect(await screen.findByText('Message:')).toBeInTheDocument();
		expect(screen.getByText('Please help me', { exact: false })).toBeInTheDocument();

		const video = document.querySelector('video');
		expect(video).toBeInTheDocument();
		expect(video).toHaveAttribute('src', 'https://video.test/sample.mp4');
		expect(video).toHaveAttribute('controls');
		expect(video).toHaveAttribute('autoplay');
		expect(video).toHaveAttribute('playsinline');
		expect(video).toHaveProperty('muted', true);

		expect(screen.getByRole('button', { name: 'Translate Another Message →' })).toBeInTheDocument();
	});

	it('shows saved-translations button text when coming from saved page', async () => {
		setLocationState({
			videoUrl: 'https://video.test/saved.mp4',
			text: 'Saved translation',
			from_saved: true
		});

		render(<Translation />);

		expect(await screen.findByRole('button', { name: 'View More Saved Translations' })).toBeInTheDocument();
	});

	it('navigates back when action button is clicked', async () => {
		const user = userEvent.setup();
		setLocationState({
			videoUrl: 'https://video.test/sample.mp4',
			text: 'Please help me',
			from_saved: false
		});

		render(<Translation />);

		await user.click(await screen.findByRole('button', { name: 'Translate Another Message →' }));

		expect(mockNavigate).toHaveBeenCalledWith(-1);
	});
});