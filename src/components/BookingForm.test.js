import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import BookingForm from './BookingForm';

describe('BookingForm Component', () => {
  // Test 1: Form renders correctly
  test('renders booking form with all fields', () => {
    const mockSubmit = jest.fn();
    render(<BookingForm onSubmit={mockSubmit} />);
    
    expect(screen.getByText('Reserve a Table')).toBeInTheDocument();
    expect(screen.getByLabelText(/First Name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Last Name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Email/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Phone/i)).toBeInTheDocument();
  });

  // Test 2: Required field validation - First Name
  test('shows error for empty first name', () => {
    const mockSubmit = jest.fn();
    render(<BookingForm onSubmit={mockSubmit} />);
    
    const submitButton = screen.getByRole('button', { name: /Reserve Table/i });
    fireEvent.click(submitButton);
    
    expect(screen.getByText('First name is required')).toBeInTheDocument();
    expect(mockSubmit).not.toHaveBeenCalled();
  });

  // Test 3: Email validation
  test('shows error for invalid email', () => {
    const mockSubmit = jest.fn();
    render(<BookingForm onSubmit={mockSubmit} />);
    
    const firstNameInput = screen.getByLabelText(/First Name/i);
    const lastNameInput = screen.getByLabelText(/Last Name/i);
    const emailInput = screen.getByLabelText(/Email/i);
    const phoneInput = screen.getByLabelText(/Phone/i);
    const dateInput = screen.getByLabelText(/Date/i);
    const timeInput = screen.getByLabelText(/Time/i);
    
    fireEvent.change(firstNameInput, { target: { value: 'John' } });
    fireEvent.change(lastNameInput, { target: { value: 'Doe' } });
    fireEvent.change(emailInput, { target: { value: 'invalid-email' } });
    fireEvent.change(phoneInput, { target: { value: '1234567890' } });
    fireEvent.change(dateInput, { target: { value: '2026-12-25' } });
    fireEvent.change(timeInput, { target: { value: '19:00' } });
    
    const submitButton = screen.getByRole('button', { name: /Reserve Table/i });
    fireEvent.click(submitButton);
    
    expect(screen.getByText('Email is invalid')).toBeInTheDocument();
  });

  // Test 4: Phone validation
  test('shows error for invalid phone number', () => {
    const mockSubmit = jest.fn();
    render(<BookingForm onSubmit={mockSubmit} />);
    
    const firstNameInput = screen.getByLabelText(/First Name/i);
    const lastNameInput = screen.getByLabelText(/Last Name/i);
    const emailInput = screen.getByLabelText(/Email/i);
    const phoneInput = screen.getByLabelText(/Phone/i);
    const dateInput = screen.getByLabelText(/Date/i);
    const timeInput = screen.getByLabelText(/Time/i);
    
    fireEvent.change(firstNameInput, { target: { value: 'John' } });
    fireEvent.change(lastNameInput, { target: { value: 'Doe' } });
    fireEvent.change(emailInput, { target: { value: 'john@example.com' } });
    fireEvent.change(phoneInput, { target: { value: '123' } });
    fireEvent.change(dateInput, { target: { value: '2026-12-25' } });
    fireEvent.change(timeInput, { target: { value: '19:00' } });
    
    const submitButton = screen.getByRole('button', { name: /Reserve Table/i });
    fireEvent.click(submitButton);
    
    expect(screen.getByText('Phone number must be at least 10 digits')).toBeInTheDocument();
  });

  // Test 5: Date validation - past date
  test('shows error for past date', () => {
    const mockSubmit = jest.fn();
    render(<BookingForm onSubmit={mockSubmit} />);
    
    const firstNameInput = screen.getByLabelText(/First Name/i);
    const lastNameInput = screen.getByLabelText(/Last Name/i);
    const emailInput = screen.getByLabelText(/Email/i);
    const phoneInput = screen.getByLabelText(/Phone/i);
    const dateInput = screen.getByLabelText(/Date/i);
    const timeInput = screen.getByLabelText(/Time/i);
    
    fireEvent.change(firstNameInput, { target: { value: 'John' } });
    fireEvent.change(lastNameInput, { target: { value: 'Doe' } });
    fireEvent.change(emailInput, { target: { value: 'john@example.com' } });
    fireEvent.change(phoneInput, { target: { value: '1234567890' } });
    fireEvent.change(dateInput, { target: { value: '2020-01-01' } });
    fireEvent.change(timeInput, { target: { value: '19:00' } });
    
    const submitButton = screen.getByRole('button', { name: /Reserve Table/i });
    fireEvent.click(submitButton);
    
    expect(screen.getByText('Date must be in the future')).toBeInTheDocument();
  });

  // Test 6: Form submission with valid data
  test('submits form when all fields are valid', () => {
    const mockSubmit = jest.fn();
    render(<BookingForm onSubmit={mockSubmit} />);
    
    const firstNameInput = screen.getByLabelText(/First Name/i);
    const lastNameInput = screen.getByLabelText(/Last Name/i);
    const emailInput = screen.getByLabelText(/Email/i);
    const phoneInput = screen.getByLabelText(/Phone/i);
    const dateInput = screen.getByLabelText(/Date/i);
    const timeInput = screen.getByLabelText(/Time/i);
    
    fireEvent.change(firstNameInput, { target: { value: 'Alice' } });
    fireEvent.change(lastNameInput, { target: { value: 'Smith' } });
    fireEvent.change(emailInput, { target: { value: 'alice@example.com' } });
    fireEvent.change(phoneInput, { target: { value: '5551234567' } });
    fireEvent.change(dateInput, { target: { value: '2026-12-25' } });
    fireEvent.change(timeInput, { target: { value: '18:00' } });
    
    const submitButton = screen.getByRole('button', { name: /Reserve Table/i });
    fireEvent.click(submitButton);
    
    expect(mockSubmit).toHaveBeenCalled();
  });

  // Test 7: Accessibility attributes
  test('has proper accessibility attributes', () => {
    const mockSubmit = jest.fn();
    render(<BookingForm onSubmit={mockSubmit} />);
    
    const firstNameInput = screen.getByLabelText(/First Name/i);
    expect(firstNameInput).toHaveAttribute('aria-required', 'true');
    
    const emailInput = screen.getByLabelText(/Email/i);
    expect(emailInput).toHaveAttribute('aria-required', 'true');
  });

  // Test 8: Error clearing on input
  test('clears error message when user starts typing', () => {
    const mockSubmit = jest.fn();
    render(<BookingForm onSubmit={mockSubmit} />);
    
    const firstNameInput = screen.getByLabelText(/First Name/i);
    const submitButton = screen.getByRole('button', { name: /Reserve Table/i });
    
    fireEvent.click(submitButton);
    expect(screen.getByText('First name is required')).toBeInTheDocument();
    
    fireEvent.change(firstNameInput, { target: { value: 'John' } });
    expect(screen.queryByText('First name is required')).not.toBeInTheDocument();
  });

  // Test 9: Submit button is accessible
  test('has clickable submit button', () => {
    const mockSubmit = jest.fn();
    render(<BookingForm onSubmit={mockSubmit} />);
    
    const submitButton = screen.getByRole('button', { name: /Reserve Table/i });
    expect(submitButton).toBeInTheDocument();
    expect(submitButton).toBeEnabled();
  });
});