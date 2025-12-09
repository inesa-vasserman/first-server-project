import { useState, useMemo } from 'react';
import Books from './Books';
import React from 'react';
import Collections from './Collections';
import axios from 'axios';
import { useQuery } from '@tanstack/react-query';

export default function Home() {
  const [view, setView] = useState('books');
  const [filters, setFilters] = useState({
    search: '',
    genre: '',
    sort: '',
  });

  const updateFilter = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const { data = [], isLoading } = useQuery({
    queryKey: ['books'],
    queryFn: async () => {
      const res = await axios.get('http://localhost:3000/api/books');
      return res.data;
    },
  });

  const filteredBooks = useMemo(() => {
    let b = [...data];

    if (filters.search) {
      b = b.filter(book =>
        book.title.toLowerCase().includes(filters.search.toLowerCase()),
      );
    }

    if (filters.genre) {
      b = b.filter(
        book => book.genre.toLowerCase() === filters.genre.toLowerCase(),
      );
    }

    if (filters.sort === 'az') b.sort((a, b) => a.title.localeCompare(b.title));
    if (filters.sort === 'za') b.sort((a, b) => b.title.localeCompare(a.title));

    return b;
  }, [data, filters]);

  if (isLoading) return <div className="animate-pulse bg-gray-200 h-40 rounded-md"></div>;

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <div className="flex gap-4 mb-10">
        <button
          type="button"
          onClick={() => setView('books')}
          className={`px-4 py-2 rounded-md ${
            view === 'books' ? 'bg-gray-900 text-white' : 'bg-gray-200'
          }`}
        >
          Books
        </button>

        <button
          type="button"
          onClick={() => setView('collections')}
          className={`px-4 py-2 rounded-md ${
            view === 'collections' ? 'bg-gray-900 text-white' : 'bg-gray-200'
          }`}
        >
          Collections
        </button>
      </div>

      {view === 'books' && (
        <Books
          filters={filters}
          updateFilter={updateFilter}
          filteredBooks={filteredBooks}
        />
      )}

      {view === 'collections' && <Collections books={data} />}
    </div>
  );
}
