import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the international patients navigation link', () => {
  render(<App />);
  const linkElement = screen.getByText(/for international patients/i);
  expect(linkElement).toBeInTheDocument();
});

test('links to the game from the banner and shows the dentist introduction before it', () => {
  render(<App />);

  const gameLink = screen.getByRole('link', { name: /play tilly’s tooth game/i });
  const videoLink = screen.getByRole('link', { name: /see how to send your video/i });
  expect(gameLink).toHaveAttribute('href', '#tooth-detective');
  expect(videoLink).toHaveAttribute('href', '#video-guide');
  expect(gameLink.parentElement).toBe(videoLink.parentElement);
  expect(gameLink).toHaveClass('hero-ghost-btn');
  expect(videoLink).toHaveClass('hero-ghost-btn');

  const dentistName = screen.getByText('Dr. Paladugula Darahasa');
  const game = document.getElementById('tooth-detective');
  expect(dentistName.compareDocumentPosition(game) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
});
