import React from 'react';

export default function CrudModal({
  isOpen,
  onClose,
  onSubmit,
  fields,
  form,
  setForm,
  title,
  children,
}) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">
      <div className="bg-white rounded-xl p-6 w-full max-w-lg shadow-xl">
        <h3 className="text-lg font-semibold mb-4">{title}</h3>

        <form onSubmit={onSubmit} className="flex flex-col gap-4">
          {fields.map(f => (
            <div key={f.key} className="flex flex-col gap-1">
              <label>{f.label}</label>
              <input
                type={f.type || 'text'}
                className="border px-3 py-2 rounded-md"
                value={form[f.key]}
                onChange={e => setForm({ ...form, [f.key]: e.target.value })}
              />
            </div>
          ))}

          {children}

          <div className="flex justify-end gap-3 mt-4">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 border rounded-md"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="px-4 py-2 bg-gray-900 text-white rounded-md"
            >
              Save
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
