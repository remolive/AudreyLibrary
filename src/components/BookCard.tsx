import React, { useState } from 'react';
import { Book, UserBook } from '../types/book';
import { getBookCoverUrl } from '../services/openLibraryApi';
import { Plus, BookOpen, Check, Clock, Star } from 'lucide-react';
import './BookCard.css';

interface BookCardProps {
  book: Book | UserBook;
  onAddToLibrary?: (book: Book, status: UserBook['status']) => void;
  onUpdateBook?: (id: string, updates: Partial<UserBook>) => void;
  onRemoveBook?: (id: string) => void;
  isInLibrary?: boolean;
}

export const BookCard: React.FC<BookCardProps> = ({ 
  book, 
  onAddToLibrary, 
  onUpdateBook,
  onRemoveBook,
  isInLibrary = false 
}) => {
  const [showActions, setShowActions] = useState(false);
  const userBook = book as UserBook;

  const handleAddToLibrary = (status: UserBook['status']) => {
    if (onAddToLibrary) {
      onAddToLibrary(book, status);
      setShowActions(false);
    }
  };

  const handleStatusChange = (status: UserBook['status']) => {
    if (onUpdateBook && userBook.id) {
      onUpdateBook(userBook.id, { status });
    }
  };

  const handleRatingChange = (rating: number) => {
    if (onUpdateBook && userBook.id) {
      onUpdateBook(userBook.id, { rating });
    }
  };

  return (
    <div className="book-card">
      <div className="book-cover">
        <img 
          src={getBookCoverUrl(book.cover_i, 'M')} 
          alt={book.title}
          onError={(e) => {
            e.currentTarget.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="200" height="300" viewBox="0 0 200 300"%3E%3Crect width="200" height="300" fill="%23e2e8f0"/%3E%3Ctext x="50%25" y="50%25" text-anchor="middle" dy=".3em" fill="%2394a3b8" font-family="sans-serif" font-size="16"%3ENo Cover%3C/text%3E%3C/svg%3E';
          }}
        />
      </div>
      <div className="book-info">
        <h3 className="book-title">{book.title}</h3>
        {book.authors && book.authors.length > 0 && (
          <p className="book-author">by {book.authors[0].name}</p>
        )}
        {book.first_publish_year && (
          <p className="book-year">First published: {book.first_publish_year}</p>
        )}
        
        {isInLibrary && userBook.status && (
          <div className="book-status">
            <span className={`status-badge status-${userBook.status}`}>
              {userBook.status === 'read' && <Check size={14} />}
              {userBook.status === 'reading' && <Clock size={14} />}
              {userBook.status === 'want-to-read' && <BookOpen size={14} />}
              {userBook.status.replace('-', ' ')}
            </span>
          </div>
        )}

        {isInLibrary && userBook.status === 'read' && (
          <div className="book-rating">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star
                key={star}
                size={16}
                className={`star ${userBook.rating && star <= userBook.rating ? 'filled' : ''}`}
                onClick={() => handleRatingChange(star)}
              />
            ))}
          </div>
        )}

        {!isInLibrary && (
          <div className="book-actions">
            {!showActions ? (
              <button 
                className="add-button"
                onClick={() => setShowActions(true)}
              >
                <Plus size={16} /> Add to Library
              </button>
            ) : (
              <div className="status-options">
                <button 
                  className="status-option"
                  onClick={() => handleAddToLibrary('want-to-read')}
                >
                  Want to Read
                </button>
                <button 
                  className="status-option"
                  onClick={() => handleAddToLibrary('reading')}
                >
                  Reading
                </button>
                <button 
                  className="status-option"
                  onClick={() => handleAddToLibrary('read')}
                >
                  Read
                </button>
              </div>
            )}
          </div>
        )}

        {isInLibrary && (
          <div className="library-actions">
            <select 
              value={userBook.status}
              onChange={(e) => handleStatusChange(e.target.value as UserBook['status'])}
              className="status-select"
            >
              <option value="want-to-read">Want to Read</option>
              <option value="reading">Currently Reading</option>
              <option value="read">Read</option>
            </select>
            {onRemoveBook && (
              <button 
                className="remove-button"
                onClick={() => onRemoveBook(userBook.id)}
              >
                Remove
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};