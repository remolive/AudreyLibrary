import React, { useState, useEffect } from 'react';
import { UserBook } from '../types/book';
import { getLibrary, updateBook, removeBookFromLibrary } from '../services/libraryService';
import { BookCard } from './BookCard';
import { BookOpen, Clock, Check, Search } from 'lucide-react';
import './Library.css';

export const Library: React.FC = () => {
  const [books, setBooks] = useState<UserBook[]>([]);
  const [filter, setFilter] = useState<'all' | UserBook['status']>('all');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    loadLibrary();
  }, []);

  const loadLibrary = () => {
    setBooks(getLibrary());
  };

  const handleUpdateBook = (id: string, updates: Partial<UserBook>) => {
    updateBook(id, updates);
    loadLibrary();
  };

  const handleRemoveBook = (id: string) => {
    removeBookFromLibrary(id);
    loadLibrary();
  };

  const filteredBooks = books.filter(book => {
    const matchesFilter = filter === 'all' || book.status === filter;
    const matchesSearch = searchQuery === '' || 
      book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      book.authors?.some(author => author.name.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesFilter && matchesSearch;
  });

  const stats = {
    total: books.length,
    read: books.filter(b => b.status === 'read').length,
    reading: books.filter(b => b.status === 'reading').length,
    wantToRead: books.filter(b => b.status === 'want-to-read').length,
  };

  return (
    <div className="library">
      <div className="library-header">
        <h2>My Library</h2>
        <div className="library-stats">
          <span className="stat">
            <BookOpen size={16} />
            {stats.total} books
          </span>
          <span className="stat stat-read">
            <Check size={16} />
            {stats.read} read
          </span>
          <span className="stat stat-reading">
            <Clock size={16} />
            {stats.reading} reading
          </span>
        </div>
      </div>

      <div className="library-controls">
        <div className="library-search">
          <Search size={16} />
          <input
            type="text"
            placeholder="Search your library..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <div className="library-filters">
          <button 
            className={`filter-button ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
          >
            All
          </button>
          <button 
            className={`filter-button ${filter === 'read' ? 'active' : ''}`}
            onClick={() => setFilter('read')}
          >
            Read
          </button>
          <button 
            className={`filter-button ${filter === 'reading' ? 'active' : ''}`}
            onClick={() => setFilter('reading')}
          >
            Reading
          </button>
          <button 
            className={`filter-button ${filter === 'want-to-read' ? 'active' : ''}`}
            onClick={() => setFilter('want-to-read')}
          >
            Want to Read
          </button>
        </div>
      </div>

      <div className="library-books">
        {filteredBooks.length === 0 ? (
          <div className="empty-state">
            <BookOpen size={48} />
            <p>
              {searchQuery || filter !== 'all' 
                ? 'No books found matching your criteria'
                : 'Your library is empty. Search for books to add them!'}
            </p>
          </div>
        ) : (
          filteredBooks.map(book => (
            <BookCard
              key={book.id}
              book={book}
              isInLibrary={true}
              onUpdateBook={handleUpdateBook}
              onRemoveBook={handleRemoveBook}
            />
          ))
        )}
      </div>
    </div>
  );
};