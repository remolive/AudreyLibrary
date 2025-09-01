# Audrey Library

A virtual library application for managing your personal book collection. Search for books using the Open Library API and track your reading progress.

## Features

- **Book Search**: Search for books by title, author, or ISBN using the Open Library API
- **Personal Library**: Add books to your reading lists (Read, Currently Reading, Want to Read)
- **Book Management**: Update reading status, add ratings, and remove books
- **Library Filtering**: Filter your library by reading status and search within your collection
- **Persistent Storage**: Your library is saved in browser localStorage

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- Yarn package manager

### Installation
```bash
# Install dependencies
yarn install

# Start development server
yarn dev
```

The application will be available at `http://localhost:5173`

### Build for Production
```bash
yarn build
```

## Usage

1. **Search for Books**: Use the search bar at the top to find books by title, author, or ISBN
2. **Add to Library**: Click "Add to Library" on any book and choose a reading status
3. **Manage Your Library**: View your collection on the right side, filter by status, and update books as needed
4. **Rate Books**: Once marked as "Read", you can add star ratings to books

## Technologies Used

- React 19 with TypeScript
- Vite for fast development and building
- Open Library API for book data
- Local Storage for data persistence
- Lucide React for icons

## Data Storage

Currently, the application uses browser localStorage to persist your library. This means:
- Your data is stored locally on your device
- Data persists between browser sessions
- Data is tied to the specific browser and device

Future enhancements could include backend integration for cross-device sync.

## API

This application uses the [Open Library API](https://openlibrary.org/developers/api), which is free and doesn't require authentication for basic searches.

## Roadmap

### Planned Features

- **Improved Search UX**: Implement debounced search that triggers automatically 500ms after the user stops typing, eliminating the need for manual search button clicks (done)

- **Book Recommendations**: Add intelligent book suggestions based on:
  - Authors in your current library
  - Genres and subjects you frequently read
  - Similar books to your highly-rated items
  - Reading patterns and preferences

- **Interactive Virtual Bookshelf**: Create an immersive library experience with:
  - Visual bookshelf display with book spines
  - Drag-and-drop functionality to reorganize books
  - Custom shelf creation and categorization
  - Sorting options (by author, genre, color, size)
  - Different view modes (grid, shelf, list)
  - Visual indicators for reading progress
  - Zoom in/out for detailed book inspection

- **Social network**: Add social network experiences to share and discover other's people books:
  - Share your library or a book with another user or look at their ones
  - Allow the user to make a Xsec voice record of a book and post it to its library
