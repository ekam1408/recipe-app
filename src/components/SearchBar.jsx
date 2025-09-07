import React, { useState } from 'react';
import PropTypes from 'prop-types';

const SearchBar = ({ onSearch }) => {
  const [searchText, setSearchText] = useState('');

  const handleInputChange = (e) => {
    setSearchText(e.target.value);
  };

  const handleSearch = () => {
    if (searchText.length >= 3) {
      onSearch(searchText);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && searchText.length >= 3) {
      onSearch(searchText);
    }
  };

  return (
    <div className="flex justify-center items-center py-4 w-full">
      <input
        type="text"
        placeholder="Search recipes by name or cuisine..."
        value={searchText}
        onChange={handleInputChange}
        onKeyPress={handleKeyPress}
        className="border border-gray-300 rounded-l px-4 py-2 w-80 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
      <button
        onClick={handleSearch}
        className="bg-blue-500 text-white px-4 py-2 rounded-r hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        Search
      </button>
    </div>
  );
};

SearchBar.propTypes = {
  onSearch: PropTypes.func.isRequired,
};

export default SearchBar;