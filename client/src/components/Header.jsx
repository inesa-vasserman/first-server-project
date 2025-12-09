import React from 'react';

export default function Header() {
  return (
    <header className="w-full bg-white border-b border-gray-200 py-4">
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">

        <div className="flex items-center gap-3">
          <div className="w-6 h-6 bg-orange-500 rounded-md"></div>
          <h1 className="text-xl font-semibold text-gray-900">Bookshelf</h1>
        </div>

      </div>
    </header>
  );
}
