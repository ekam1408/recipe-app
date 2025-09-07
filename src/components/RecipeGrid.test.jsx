import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import RecipeGrid from './RecipeGrid';

describe('RecipeGrid Component', () => {
  const dummyRecipes = [
    {
      id: '1',
      name: 'Spaghetti Carbonara',
      cuisine: 'Italian',
      cookTimeMinutes: 30,
      tags: ['Pasta', 'Dinner'],
    },
    {
      id: '2',
      name: 'Chicken Tikka Masala',
      cuisine: 'Indian',
      cookTimeMinutes: 45,
      tags: ['Spicy', 'Dinner'],
    },
  ];

  test('renders recipes in a grid', () => {
    render(<RecipeGrid recipes={dummyRecipes} />);

    expect(screen.getByText('Spaghetti Carbonara')).toBeInTheDocument();
    expect(screen.getByText('Chicken Tikka Masala')).toBeInTheDocument();
  });

  test('sorts recipes by cook time', () => {
    render(<RecipeGrid recipes={dummyRecipes} />);

    const sortButton = screen.getByRole('button', { name: /sort by cook time/i });
    fireEvent.click(sortButton);

    const recipeCards = screen.getAllByRole('heading', { level: 3 });
    expect(recipeCards[0]).toHaveTextContent('Chicken Tikka Masala');
    expect(recipeCards[1]).toHaveTextContent('Spaghetti Carbonara');
  });

  test('filters recipes by tag', () => {
    render(<RecipeGrid recipes={dummyRecipes} />);

    const filterInput = screen.getByPlaceholderText('Filter by tag');
    fireEvent.change(filterInput, { target: { value: 'Pasta' } });

    expect(screen.getByText('Spaghetti Carbonara')).toBeInTheDocument();
    expect(screen.queryByText('Chicken Tikka Masala')).not.toBeInTheDocument();
  });

  test('displays message when no recipes match filter', () => {
    render(<RecipeGrid recipes={dummyRecipes} />);

    const filterInput = screen.getByPlaceholderText('Filter by tag');
    fireEvent.change(filterInput, { target: { value: 'Nonexistent' } });

    expect(screen.getByText('No recipes found. Try adjusting your filters!')).toBeInTheDocument();
  });
});