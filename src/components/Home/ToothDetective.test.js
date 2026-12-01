import { fireEvent, render, screen } from '@testing-library/react';
import ToothDetective from './ToothDetective';

beforeEach(() => {
  window.localStorage.clear();
});

test('cleans tooth surfaces with the toothbrush and awards Smile Points', () => {
  render(<ToothDetective />);

  fireEvent.click(screen.getByRole('button', { name: /upper-left tooth surface/i }));

  expect(screen.getByLabelText(/upper-left tooth surface, cleaned/i)).toBeInTheDocument();
  expect(screen.getByLabelText(/5 smile points total/i)).toBeInTheDocument();
  expect(window.localStorage.getItem('toothDetectivePoints')).toBe('5');
});

test('teaches players to use floss between teeth', () => {
  const { container } = render(<ToothDetective />);

  expect(screen.getByRole('img', { name: /tilly and her neighboring teeth/i })).toBeInTheDocument();
  expect(container.querySelectorAll('.tooth-game-neighbor')).toHaveLength(2);

  fireEvent.click(screen.getByRole('button', { name: /gap between tilly and the left tooth/i }));

  expect(screen.getByRole('status')).toHaveTextContent(/choose floss to reach it/i);
  expect(screen.getByLabelText(/0 smile points total/i)).toBeInTheDocument();

  fireEvent.click(screen.getByRole('button', { name: /^floss$/i }));
  fireEvent.click(screen.getByRole('button', { name: /gap between tilly and the left tooth/i }));

  expect(screen.getByLabelText(/gap between tilly and the left tooth, cleaned/i)).toBeInTheDocument();
  expect(screen.getByLabelText(/5 smile points total/i)).toBeInTheDocument();
});

test('restores previously saved Smile Points', () => {
  window.localStorage.setItem('toothDetectivePoints', '30');

  render(<ToothDetective />);

  expect(screen.getByLabelText(/30 smile points total/i)).toBeInTheDocument();
});

test('completes a round after cleaning every spot and can start again', () => {
  render(<ToothDetective />);

  fireEvent.click(screen.getByRole('button', { name: /upper-left tooth surface/i }));
  fireEvent.click(screen.getByRole('button', { name: /upper-right tooth surface/i }));
  fireEvent.click(screen.getByRole('button', { name: /lower tooth surface/i }));
  fireEvent.click(screen.getByRole('button', { name: /^floss$/i }));
  fireEvent.click(screen.getByRole('button', { name: /gap between tilly and the left tooth/i }));
  fireEvent.click(screen.getByRole('button', { name: /gap between tilly and the right tooth/i }));

  expect(screen.getByRole('heading', { name: /sparkling smile/i })).toBeInTheDocument();
  expect(screen.getByText((_, element) => (
    element.tagName === 'P' && element.textContent.includes('You earned 25 Smile Points')
  ))).toBeInTheDocument();

  fireEvent.click(screen.getByRole('button', { name: /play again/i }));
  expect(screen.getByLabelText(/tooth cleaning progress/i)).toHaveAttribute('aria-valuenow', '0');
});
