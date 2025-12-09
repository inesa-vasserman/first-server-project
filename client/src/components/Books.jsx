import { useState } from 'react';
import { useApi } from '../hooks/useApi';
import CrudModal from './CrudModal';
import React from 'react';

export default function Books({ filters, updateFilter, filteredBooks }) {
  const booksApi = useApi('books');

  const [state, setState] = useState({
    modalOpen: false,
    editId: null,
    searchId: '',
    form: {
      title: '',
      author: '',
      year: '',
      genre: '',
      rating: '',
      isRead: false,
      cover: '',
    },
  });

  const updateState = patch =>
    setState(prev => ({ ...prev, ...patch }));

  const updateForm = patch =>
    setState(prev => ({
      ...prev,
      form: { ...prev.form, ...patch },
    }));

  const openCreate = () => {
    updateState({
      editId: null,
      modalOpen: true,
      form: {
        title: '',
        author: '',
        year: '',
        genre: '',
        rating: '',
        isRead: false,
        cover: '',
      },
    });
  };

  const openEdit = (book) => {
    updateState({
      editId: book.id,
      modalOpen: true,
      form: { ...book },
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (state.editId)
      booksApi.update.mutate({ id: state.editId, body: state.form });
    else booksApi.create.mutate(state.form);

    updateState({ modalOpen: false });
  };

  const handleDelete = (id) => {
    booksApi.remove.mutate(id);
  };

  const filtered
    = state.searchId.trim() === ''
      ? filteredBooks
      : filteredBooks.filter(b => b.id === state.searchId);

  return (
    <>
      <div className="flex justify-between mb-4">
        <button
          type="button"
          onClick={openCreate}
          className="px-4 py-2 bg-gray-900 text-white rounded-md"
        >
          + Add Book
        </button>

        <div className="flex gap-2">
          <input
            className="border px-3 py-2 rounded-md"
            placeholder="Find by ID"
            value={state.searchId}
            onChange={e => updateState({ searchId: e.target.value })}
          />
        </div>
      </div>

      <div className="bg-white border p-6 rounded-xl mb-6">
        <form className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="flex flex-col gap-1">
            <label>Search</label>
            <input
              type="text"
              className="border px-4 py-2 rounded-md"
              value={filters.search}
              onChange={e => updateFilter('search', e.target.value)}
            />
          </div>

          <div className="flex flex-col gap-1">
            <label>Genre</label>
            <select
              className="border px-4 py-2 rounded-md"
              value={filters.genre}
              onChange={e => updateFilter('genre', e.target.value)}
            >
              <option value="">All</option>
              <option value="Fiction">Fiction</option>
              <option value="Fantasy">Fantasy</option>
              <option value="Romance">Romance</option>
              <option value="Dystopian Fiction">Dystopian Fiction</option>
            </select>
          </div>

          <div className="flex flex-col gap-1">
            <label>Sort</label>
            <select
              className="border px-4 py-2 rounded-md"
              value={filters.sort}
              onChange={e => updateFilter('sort', e.target.value)}
            >
              <option value="">None</option>
              <option value="az">A → Z</option>
              <option value="za">Z → A</option>
            </select>
          </div>
        </form>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
        {filtered.map(book => (
          <div
            key={book.id}
            className="bg-white border rounded-lg p-3 shadow-sm hover:shadow-md"
          >
            {book.cover && (
              <img
                src={book.cover}
                alt={book.title}
                className="w-full h-40 object-cover rounded-md mb-3"
              />
            )}

            <h3 className="text-sm font-semibold">{book.title}</h3>
            <p className="text-xs text-gray-600">{book.author}</p>

            <div className="flex justify-between mt-2">
              <button
                type="button"
                onClick={() => openEdit(book)}
                className="text-blue-600 text-xs"
              >
                Edit
              </button>

              <button
                type="button"
                onClick={() => handleDelete(book.id)}
                className="text-red-600 text-xs"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      <CrudModal
        isOpen={state.modalOpen}
        onClose={() => updateState({ modalOpen: false })}
        title={state.editId ? 'Edit Book' : 'Add Book'}
        form={state.form}
        setForm={form => updateState({ form })}
        onSubmit={handleSubmit}
        fields={[
          { key: 'title', label: 'Title' },
          { key: 'author', label: 'Author' },
          { key: 'year', label: 'Year' },
          { key: 'genre', label: 'Genre' },
          { key: 'rating', label: 'Rating' },
          { key: 'cover', label: 'Cover URL' },
        ]}
      />
    </>
  );
}
