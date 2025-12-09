import { useState } from 'react';
import CrudModal from './CrudModal';
import { useApi } from '../hooks/useApi';
import React from 'react';

export default function Collections({ books }) {
  const collectionsApi = useApi('collections');

  const [state, setState] = useState({
    modalOpen: false,
    editId: null,
    searchId: '',
    form: {
      name: '',
      description: '',
      bookIds: [],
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
      form: { name: '', description: '', bookIds: [] },
    });
  };

  const openEdit = (col) => {
    updateState({
      editId: col.id,
      modalOpen: true,
      form: {
        name: col.name,
        description: col.description,
        bookIds: [...col.bookIds],
      },
    });
  };

  const toggleBook = (id) => {
    updateForm({
      bookIds: state.form.bookIds.includes(id)
        ? state.form.bookIds.filter(b => b !== id)
        : [...state.form.bookIds, id],
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (state.editId) {
      collectionsApi.update.mutate({ id: state.editId, body: state.form });
    }
    else {
      collectionsApi.create.mutate(state.form);
    }

    updateState({ modalOpen: false });
  };

  const handleDelete = (id) => {
    collectionsApi.remove.mutate(id);
  };

  if (collectionsApi.list.isLoading)
    return <div className="p-10 text-center">Loading...</div>;

  const filtered
    = state.searchId.trim() === ''
      ? collectionsApi.list.data
      : collectionsApi.list.data.filter(c => c.id === state.searchId);

  return (
    <div>
      <div className="flex justify-between mb-4">
        <button
          type="button"
          onClick={openCreate}
          className="px-4 py-2 bg-gray-900 text-white rounded-md"
        >
          + Add Collection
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

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {filtered.map((col) => {
          const booksInCol = books.filter(b => col.bookIds.includes(b.id));

          return (
            <div
              key={col.id}
              className="bg-white border rounded-xl p-5 shadow-sm hover:shadow-md"
            >
              <h3 className="text-lg font-semibold">{col.name}</h3>
              <p className="text-sm text-gray-600 mb-3">{col.description}</p>

              <div className="flex gap-2 overflow-x-auto pb-2">
                {booksInCol.map(b => (
                  <img
                    key={b.id}
                    src={b.cover}
                    alt={b.title}
                    className="w-16 h-24 object-cover rounded-md"
                  />
                ))}
              </div>

              <div className="flex justify-between mt-3">
                <button
                  type="button"
                  onClick={() => openEdit(col)}
                  className="text-blue-600 text-xs"
                >
                  Edit
                </button>

                <button
                  type="button"
                  onClick={() => handleDelete(col.id)}
                  className="text-red-600 text-xs"
                >
                  Delete
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <CrudModal
        isOpen={state.modalOpen}
        onClose={() => updateState({ modalOpen: false })}
        title={state.editId ? 'Edit Collection' : 'Add Collection'}
        form={state.form}
        setForm={newForm => updateState({ form: newForm })}
        onSubmit={handleSubmit}
        fields={[
          { key: 'name', label: 'Name' },
          { key: 'description', label: 'Description' },
        ]}
      >
        <div className="max-h-40 overflow-y-auto border p-3 rounded-md mt-2">
          {books.map(b => (
            <label key={b.id} className="flex items-center gap-2 mb-1">
              <input
                type="checkbox"
                checked={state.form.bookIds.includes(b.id)}
                onChange={() => toggleBook(b.id)}
              />
              {b.title}
            </label>
          ))}
        </div>
      </CrudModal>
    </div>
  );
}
