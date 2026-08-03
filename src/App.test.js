import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

describe('App Component', () => {
  test('renders header with branding', () => {
    render(<App />);
    // Check for Mediterranean Restaurant text which is in the header
    expect(screen.getByText(/Mediterranean Restaurant/i)).toBeInTheDocument();
  });

  test('renders booking form on initial load', () => {
    render(<App />);
    expect(screen.getByText(/Reserve a Table/i)).toBeInTheDocument();
  });

  test('renders footer with restaurant name', () => {
    render(<App />);
    expect(screen.getByText(/Little Lemon Restaurant/i)).toBeInTheDocument();
  });
});