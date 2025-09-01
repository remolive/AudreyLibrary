import React, { useState } from 'react';
import { SearchBar } from './components/SearchBar';
import { SearchResults } from './components/SearchResults';
import { Library } from './components/Library';
import { Book, SearchParams, UserBook } from './types/book';
import { searchBooks } from './services/openLibraryApi';
import { addBookToLibrary } from './services/libraryService';
import './App.css';

function App() {
  const [searchResults, setSearchResults] = useState<Book[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const [libraryKey, setLibraryKey] = useState(0);

  const handleSearch = async (params: SearchParams) => {
    setIsLoading(true);
    setHasSearched(true);
    try {
      const results = await searchBooks(params);
      setSearchResults(results);
    } catch (error) {
      console.error('Search failed:', error);
      setSearchResults([]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleAddToLibrary = (book: Book, status: UserBook['status']) => {
    addBookToLibrary(book, status);
    setLibraryKey(prev => prev + 1);
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>Audrey Library</h1>
        <p>Your Personal Book Collection Manager</p>
      </header>

      <SearchBar onSearch={handleSearch} isLoading={isLoading} />

      <div className="main-content">
        <SearchResults
          books={searchResults}
          isLoading={isLoading}
          hasSearched={hasSearched}
          onAddToLibrary={handleAddToLibrary}
        />
        <Library key={libraryKey} />
      </div>
    </div>
  );
}

export default App;