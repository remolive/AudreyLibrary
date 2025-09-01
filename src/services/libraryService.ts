import { UserBook, Book } from '../types/book';

const STORAGE_KEY = 'audrey_library_books';

export const getLibrary = (): UserBook[] => {
  const stored = localStorage.getItem(STORAGE_KEY);
  return stored ? JSON.parse(stored) : [];
};

export const saveLibrary = (books: UserBook[]): void => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(books));
};

export const addBookToLibrary = (
  book: Book,
  status: UserBook['status'],
  notes?: string,
  rating?: number,
  tags?: string[]
): UserBook => {
  const userBook: UserBook = {
    ...book,
    id: `${book.key}_${Date.now()}`,
    status,
    notes,
    rating,
    tags,
    dateAdded: new Date().toISOString(),
    dateRead: status === 'read' ? new Date().toISOString() : undefined,
  };

  const library = getLibrary();
  const existingIndex = library.findIndex(b => b.key === book.key);
  
  if (existingIndex >= 0) {
    library[existingIndex] = userBook;
  } else {
    library.push(userBook);
  }
  
  saveLibrary(library);
  return userBook;
};

export const updateBook = (id: string, updates: Partial<UserBook>): void => {
  const library = getLibrary();
  const index = library.findIndex(book => book.id === id);
  
  if (index >= 0) {
    library[index] = { ...library[index], ...updates };
    if (updates.status === 'read' && !library[index].dateRead) {
      library[index].dateRead = new Date().toISOString();
    }
    saveLibrary(library);
  }
};

export const removeBookFromLibrary = (id: string): void => {
  const library = getLibrary();
  const filtered = library.filter(book => book.id !== id);
  saveLibrary(filtered);
};

export const getBooksByStatus = (status: UserBook['status']): UserBook[] => {
  return getLibrary().filter(book => book.status === status);
};

export const searchLibrary = (query: string): UserBook[] => {
  const library = getLibrary();
  const lowerQuery = query.toLowerCase();
  
  return library.filter(book => 
    book.title.toLowerCase().includes(lowerQuery) ||
    book.authors?.some(author => author.name.toLowerCase().includes(lowerQuery)) ||
    book.tags?.some(tag => tag.toLowerCase().includes(lowerQuery)) ||
    book.notes?.toLowerCase().includes(lowerQuery)
  );
};