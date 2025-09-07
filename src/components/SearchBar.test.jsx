import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import SearchBar from './SearchBar';

describe('SearchBar Component', () => {
  test('renders input and button', () => {
    render(<SearchBar onSearch={jest.fn()} />);

    expect(screen.getByPlaceholderText('Search recipes by name or cuisine...')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /search/i })).toBeInTheDocument();
  });

  test('calls onSearch when Enter key is pressed with valid input', () => {
    const mockOnSearch = jest.fn();
    render(<SearchBar onSearch={mockOnSearch} />);

    const input = screen.getByPlaceholderText('Search recipes by name or cuisine...');
    fireEvent.change(input, { target: { value: 'Pasta' } });
    fireEvent.keyPress(input, { key: 'Enter', code: 'Enter' });

    expect(mockOnSearch).toHaveBeenCalledWith('Pasta');
  });

  test('calls onSearch when button is clicked with valid input', () => {
    const mockOnSearch = jest.fn();
    render(<SearchBar onSearch={mockOnSearch} />);

    const input = screen.getByPlaceholderText('Search recipes by name or cuisine...');
    const button = screen.getByRole('button', { name: /search/i });

    fireEvent.change(input, { target: { value: 'Pasta' } });
    fireEvent.click(button);

    expect(mockOnSearch).toHaveBeenCalledWith('Pasta');
  });

  test('does not call onSearch for input less than 3 characters', () => {
    const mockOnSearch = jest.fn();
    render(<SearchBar onSearch={mockOnSearch} />);

    const input = screen.getByPlaceholderText('Search recipes by name or cuisine...');
    const button = screen.getByRole('button', { name: /search/i });

    fireEvent.change(input, { target: { value: 'Pi' } });
    fireEvent.click(button);

    expect(mockOnSearch).not.toHaveBeenCalled();
  });
});