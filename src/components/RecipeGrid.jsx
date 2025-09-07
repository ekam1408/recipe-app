import React, { useState } from 'react';
import PropTypes from 'prop-types';

const RecipeGrid = ({ recipes }) => {
  const [sortOrder, setSortOrder] = useState('asc');
  const [filterTag, setFilterTag] = useState('');

  const handleSort = () => {
    setSortOrder((prevOrder) => (prevOrder === 'asc' ? 'desc' : 'asc'));
  };

  const handleFilterChange = (e) => {
    setFilterTag(e.target.value);
  };

  const sortedRecipes = [...recipes].sort((a, b) => {
    return sortOrder === 'asc'
      ? a.cookTimeMinutes - b.cookTimeMinutes
      : b.cookTimeMinutes - a.cookTimeMinutes;
  });

  const filteredRecipes = sortedRecipes.filter((recipe) =>
    filterTag
      ? recipe.tags.some((item) =>
          item.toLowerCase().includes(filterTag.trim().toLowerCase())
        )
      : true
  );
  

  return (
    <div className="p-4">
      <div className="flex justify-between items-center mb-4">
        <button
          onClick={handleSort}
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          Sort by Cook Time ({sortOrder === 'asc' ? 'Ascending' : 'Descending'})
        </button>
        <input
          type="text"
          placeholder="Filter by tag"
          value={filterTag}
          onChange={handleFilterChange}
          className="border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {filteredRecipes.length === 0 ? (
          <p className="text-center text-gray-500">No recipes found. Try adjusting your filters!</p>
        ) : (
          filteredRecipes.map((recipe) => (
            <div key={recipe.id} className="border border-gray-300 rounded p-4 shadow hover:shadow-lg">
              <h3 className="text-xl font-bold mb-2">{recipe.name}</h3>
              <p className="text-gray-700">Cuisine: {recipe.cuisine}</p>
              <p className="text-gray-700">Cook Time: {recipe.cookTimeMinutes} minutes</p>
              <p className="text-gray-700">Tags: {recipe.tags.join(', ')}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

RecipeGrid.propTypes = {
  recipes: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string.isRequired,
      name: PropTypes.string.isRequired,
      cuisine: PropTypes.string.isRequired,
      cookTimeMinutes: PropTypes.number.isRequired,
      tags: PropTypes.arrayOf(PropTypes.string).isRequired,
    })
  ).isRequired,
};

export default RecipeGrid;