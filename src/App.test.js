import { render, screen } from '@testing-library/react';
import App from './App';

test('renders TaskFlow heading', () => {
  render(<App />);
  const headingElement = screen.getByText(/TaskFlow/i);
  expect(headingElement).toBeInTheDocument();
});
