import { render, screen } from '@testing-library/react';
import App from './App';

// Mock canvas getContext
HTMLCanvasElement.prototype.getContext = jest.fn();

test('renders portfolio welcome message', () => {
  render(<App />);
  const linkElement = screen.getByText(/Welcome to My Cybersecurity Portfolio/i);
  expect(linkElement).toBeInTheDocument();
});
