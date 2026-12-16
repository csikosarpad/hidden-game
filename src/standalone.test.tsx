import { act, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import App from './App';
import { ThemeProvider } from './theme/ThemeContext';
import { cn } from './style';

vi.mock('./audio/AudioContext', () => ({
    useAudio: () => ({
        isMusicEnabled: false,
        toggleMusic: vi.fn(),
        playSound: vi.fn(),
    }),
}));

afterEach(() => {
    localStorage.clear();
    vi.useRealTimers();
});

describe('standalone game', () => {
    it('renders the real game and supports pause and resume', () => {
        render(<ThemeProvider><App /></ThemeProvider>);

        expect(screen.getByRole('heading', { name: 'Elrejtett tárgyak' })).toBeInTheDocument();
        expect(screen.getByText('Hátralévő: 12/12')).toBeInTheDocument();
        expect(screen.getByAltText('Játék jelenet').getAttribute('src')).toMatch(/^\.\/images\/map\/.+\.png$/);

        fireEvent.click(screen.getByRole('button', { name: 'Szünet' }));
        expect(screen.getByText('Pause')).toBeVisible();
        fireEvent.click(screen.getByRole('button', { name: 'Folytatás' }));
        expect(screen.getByAltText('Játék jelenet')).toBeVisible();
    });

    it('retains the shared class merge behavior', () => {
        expect(cn('p-2 text-white', false, 'p-4')).toBe('text-white p-4');
    });

    it('shows a persistent victory message and allows a new game', () => {
        vi.useFakeTimers();
        render(<ThemeProvider><App /></ThemeProvider>);

        const scene = screen.getByAltText('Játék jelenet');
        vi.spyOn(scene, 'getBoundingClientRect').mockReturnValue({
            x: 0, y: 0, left: 0, top: 0, right: 1000, bottom: 1000,
            width: 1000, height: 1000, toJSON: () => ({}),
        });
        const markers = scene.parentElement!.querySelectorAll<HTMLDivElement>('div[aria-hidden="true"]');
        expect(markers).toHaveLength(12);
        const positions = Array.from(markers, marker => ({
            clientX: parseFloat(marker.style.left) * 10,
            clientY: parseFloat(marker.style.top) * 10,
        }));

        positions.forEach(position => fireEvent.click(scene, position));

        expect(screen.getByText('Hátralévő: 0/12')).toBeVisible();
        expect(screen.getByRole('status')).toHaveTextContent('Gratulálok! Megtaláltál minden tárgyat');
        expect(screen.queryByText('Pause')).not.toBeVisible();
        expect(screen.getByRole('button', { name: 'Folytatás' })).toBeDisabled();
        expect(scene).toBeVisible();

        act(() => vi.advanceTimersByTime(5000));
        expect(screen.getByRole('status')).toHaveTextContent('Gratulálok! Megtaláltál minden tárgyat');

        fireEvent.click(screen.getByRole('button', { name: 'Új játék' }));
        expect(screen.getByText('Hátralévő: 12/12')).toBeVisible();
        expect(screen.getByRole('button', { name: 'Szünet' })).toBeEnabled();
        expect(screen.queryByRole('status')).not.toBeInTheDocument();
    });

    it('does not let a previous game clear the new game message', () => {
        vi.useFakeTimers();
        render(<ThemeProvider><App /></ThemeProvider>);
        const scene = screen.getByAltText('Játék jelenet');
        vi.spyOn(scene, 'getBoundingClientRect').mockReturnValue({
            x: 0, y: 0, left: 0, top: 0, right: 1000, bottom: 1000,
            width: 1000, height: 1000, toJSON: () => ({}),
        });

        fireEvent.click(scene, { clientX: -100, clientY: -100 });
        act(() => vi.advanceTimersByTime(400));
        fireEvent.click(screen.getByRole('button', { name: 'Új játék' }));
        fireEvent.click(scene, { clientX: -100, clientY: -100 });
        act(() => vi.advanceTimersByTime(300));
        expect(screen.getByRole('status')).toHaveTextContent('Nem itt');
    });
});
