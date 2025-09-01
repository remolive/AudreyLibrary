export interface Book {
  key: string;
  title: string;
  authors?: { name: string }[];
  isbn?: string[];
  first_publish_year?: number;
  cover_i?: number;
  subject?: string[];
  publisher?: string[];
  language?: string[];
  number_of_pages?: number;
}

export interface UserBook extends Book {
  id: string;
  status: 'read' | 'reading' | 'want-to-read';
  rating?: number;
  notes?: string;
  dateAdded: string;
  dateRead?: string;
  tags?: string[];
}

export interface SearchParams {
  query: string;
  searchType: 'title' | 'author' | 'isbn' | 'all';
  limit?: number;
}