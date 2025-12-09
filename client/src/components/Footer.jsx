import React from 'react';

export default function Footer() {
  return (
    <footer className="w-full bg-white border-t border-gray-200 py-10 mt-16">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-3 gap-10">

        <div>
          <h3 className="text-sm font-semibold text-gray-900 mb-4">
            About Bookshelf
          </h3>
          <p className="text-gray-600 text-sm">
            A lightweight reading manager built with React & Express.
          </p>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-gray-900 mb-4">
            Navigation
          </h3>
          <ul className="space-y-2 text-sm text-gray-600">
            <li className="hover:text-gray-900 cursor-pointer">Library</li>
            <li className="hover:text-gray-900 cursor-pointer">Books</li>
            <li className="hover:text-gray-900 cursor-pointer">Collections</li>
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h3 className="text-sm font-semibold text-gray-900 mb-4">
            Updates
          </h3>

          <div className="flex gap-2">
            <input
              type="email"
              placeholder="Your email"
              className="p-2 border border-gray-300 rounded-md text-sm flex-1"
            />

            <button className="px-4 py-2 bg-gray-900 text-white rounded-md text-sm hover:bg-gray-700 transition">
              Subscribe
            </button>
          </div>
        </div>

      </div>

      <p className="text-center text-xs text-gray-500 mt-10">
        ©
        {' '}
        {new Date().getFullYear()}
        {' '}
        Bookshelf — All rights reserved.
      </p>
    </footer>
  );
}
