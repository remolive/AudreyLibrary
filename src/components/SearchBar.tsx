import React, { useState, useRef, useEffect } from 'react';
import { Search } from 'lucide-react';
import { SearchParams } from '../types/book';
import './SearchBar.css';

interface SearchBarProps {
  onSearch: (params: SearchParams) => void;
  isLoading?: boolean;
}

export const SearchBar: React.FC<SearchBarProps> = ({ onSearch, isLoading }) => {
  const [searchType, setSearchType] = useState<SearchParams['searchType']>('all');
  const timeoutRef = useRef<number | null>(null);

  const handleChange = (newQuery: string) => {
    // Clear any existing timeout
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    // Only search if there's a query
    if (newQuery.trim()) {
      // Set a new timeout for 500ms
      timeoutRef.current = window.setTimeout(() => {
        onSearch({ query: newQuery, searchType });
      }, 500);
    }
  };

  return (
    <form className="search-bar">
      <div className="search-input-group">
        <input
          type="text"
          onChange={(e) => handleChange(e.target.value)}
          placeholder="Search for books (auto-searches as you type)..."
          className="search-input"
        />
        <select
          value={searchType}
          onChange={(e) => setSearchType(e.target.value as SearchParams['searchType'])}
          className="search-type"
          disabled={isLoading}
        >
          <option value="all">All</option>
          <option value="title">Title</option>
          <option value="author">Author</option>
          <option value="isbn">ISBN</option>
        </select>
        {isLoading && (
          <div className="search-indicator">
            <Search size={20} />
            <span>Searching...</span>
          </div>
        )}
      </div>
    </form>
  );
};
