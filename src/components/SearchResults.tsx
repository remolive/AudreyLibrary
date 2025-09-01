import React from 'react';
import { Book } from '../types/book';
import { BookCard } from './BookCard';
import { Search } from 'lucide-react';
import './SearchResults.css';

interface SearchResultsProps {
  books: Book[];
  isLoading: boolean;
  hasSearched: boolean;
  onAddToLibrary: (book: Book, status: any) => void;
}

export const SearchResults: React.FC<SearchResultsProps> = ({
  books,
  isLoading,
  hasSearched,
  onAddToLibrary,
}) => {
  if (isLoading) {
    return (
      <div className="search-results">
        <div className="loading-state">
          <div className="spinner"></div>
          <p>Searching for books...</p>
        </div>
      </div>
    );
  }

  if (!hasSearched) {
    return (
      <div className="search-results">
        <div className="empty-state">
          <Search size={48} />
          <h3>Search for Books</h3>
          <p>Find books by title, author, or ISBN to add to your library</p>
        </div>
      </div>
    );
  }

  if (books.length === 0) {
    return (
      <div className="search-results">
        <div className="empty-state">
          <Search size={48} />
          <h3>No Results Found</h3>
          <p>Try searching with different keywords</p>
        </div>
      </div>
    );
  }

  return (
    <div className="search-results">
      <div className="results-header">
        <h2>Search Results</h2>
        <span className="results-count">{books.length} books found</span>
      </div>
      <div className="results-list">
        {books.map((book) => (
          <BookCard
            key={book.key}
            book={book}
            onAddToLibrary={onAddToLibrary}
            isInLibrary={false}
          />
        ))}
      </div>
    </div>
  );
};