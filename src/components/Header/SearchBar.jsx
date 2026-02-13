import React from 'react';
import { Search } from '@mui/icons-material';

const SearchBar = () => {
    return (
        <div className="relative w-full">
            <input
                type="text"
                placeholder="Search for products..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all text-gray-700"
            />
            <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
                <Search className="text-gray-400" />
            </div>
        </div>
    );
};

export default SearchBar;
