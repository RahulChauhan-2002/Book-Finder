import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { clearFavorites, toggleFavorite } from './favoritesSlice';
import { openDetails } from '../ui/uiSlice';

export default function FavoritesBar() {
  const favorites = useSelector(state => state.favorites.items);
  const dispatch = useDispatch();

  if (favorites.length === 0) return null;

  return (
    <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center">
            <span className="text-2xl">⭐</span>
          </div>
          <div>
            <h3 className="text-xl font-bold text-gray-800">Your Favorite Books</h3>
            <p className="text-sm text-gray-500">{favorites.length} book{favorites.length > 1 ? 's' : ''} saved</p>
          </div>
        </div>
        <button
          onClick={() => dispatch(clearFavorites())}
          className="text-sm text-red-600 hover:text-red-700 font-medium"
        >
          Clear All
        </button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
        {favorites.map(book => (
          <div key={book.key} className="group relative text-center">
            <img
              src={book.cover_i ? `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg` : `data:image/svg+xml,...`}
              alt={book.title}
              className="w-full aspect-[2/3] object-cover rounded-md shadow-sm cursor-pointer"
              onClick={() => dispatch(openDetails(book.key))}
            />
            <p className="text-xs text-gray-600 mt-2 line-clamp-2">{book.title}</p>
            <button
              onClick={() => dispatch(toggleFavorite(book))}
              className="absolute top-1 right-1 w-6 h-6 flex items-center justify-center rounded-full bg-red-500 text-white transition opacity-0 group-hover:opacity-100"
              title="Remove from favorites"
            >
              &times;
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}