import axios from 'axios';
import { Book, SearchParams } from '../types/book';

const BASE_URL = 'https://openlibrary.org';
const COVERS_URL = 'https://covers.openlibrary.org';

export const searchBooks = async ({ query, searchType, limit = 20 }: SearchParams): Promise<Book[]> => {
  if (!query.trim()) return [];

  let searchUrl = `${BASE_URL}/search.json?`;
  
  switch (searchType) {
    case 'title':
      searchUrl += `title=${encodeURIComponent(query)}`;
      break;
    case 'author':
      searchUrl += `author=${encodeURIComponent(query)}`;
      break;
    case 'isbn':
      searchUrl += `isbn=${encodeURIComponent(query)}`;
      break;
    default:
      searchUrl += `q=${encodeURIComponent(query)}`;
  }
  
  searchUrl += `&limit=${limit}`;

  try {
    const response = await axios.get(searchUrl);
    return response.data.docs.map((doc: any) => ({
      key: doc.key,
      title: doc.title,
      authors: doc.author_name?.map((name: string) => ({ name })),
      isbn: doc.isbn,
      first_publish_year: doc.first_publish_year,
      cover_i: doc.cover_i,
      subject: doc.subject,
      publisher: doc.publisher,
      language: doc.language,
      number_of_pages: doc.number_of_pages_median,
    }));
  } catch (error) {
    console.error('Error searching books:', error);
    return [];
  }
};

export const getBookCoverUrl = (coverId: number | undefined, size: 'S' | 'M' | 'L' = 'M'): string => {
  if (!coverId) return '/placeholder-book.png';
  return `${COVERS_URL}/b/id/${coverId}-${size}.jpg`;
};