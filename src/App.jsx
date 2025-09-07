import React, { useState, Suspense, lazy } from 'react';
const SearchBar = lazy(() => import('./components/SearchBar'));
const RecipeGrid = lazy(() => import('./components/RecipeGrid'));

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
  {
    id: '3',
    name: 'Sushi Platter',
    cuisine: 'Japanese',
    cookTimeMinutes: 60,
    tags: ['Seafood', 'Lunch'],
  },
  {
    id: '4',
    name: 'Caesar Salad',
    cuisine: 'American',
    cookTimeMinutes: 15,
    tags: ['Salad', 'Healthy'],
  },
  {
    id: '5',
    name: 'Beef Stroganoff',
    cuisine: 'Russian',
    cookTimeMinutes: 40,
    tags: ['Beef', 'Dinner'],
  },
];

const App = () => {
  const [recipes, setRecipes] = useState(dummyRecipes);
  const [error, _] = useState(null);

  const handleSearch = (query) => {
    const filteredRecipes = dummyRecipes.filter(
      (recipe) =>
        recipe.name.toLowerCase().includes(query.toLowerCase()) ||
        recipe.cuisine.toLowerCase().includes(query.toLowerCase())
    );
    setRecipes(filteredRecipes);
  };

  return (
    <div className="min-h-screen w-full bg-gray-100 text-gray-800">
      <h1 className="text-4xl font-bold text-center py-6">Recipe Finder</h1>
      <Suspense fallback={<div className="text-center">Loading...</div>}>
        <SearchBar onSearch={handleSearch} />
        {error && <p className="text-red-500 text-center mt-4">{error}</p>}
        <RecipeGrid recipes={recipes} />
      </Suspense>
    </div>
  );
};

export default App;
