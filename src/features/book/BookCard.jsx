import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { openDetails } from '../ui/uiSlice'
import { toggleFavorite } from '../favorites/favoritesSlice'

// This helper function correctly builds the cover URL from the book data
const getCoverUrl = (book) => {
  if (book.cover_i) {
    return `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`
  }
  return null // Return null if no cover is found, the placeholder will be used
}

// This helper function provides a fallback SVG image
const getPlaceholderSvg = () => {
  return `data:image/svg+xml;charset=UTF-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='300' viewBox='0 0 200 300'%3E%3Cdefs%3E%3ClinearGradient id='grad' x1='0%25' y1='0%25' x2='100%25' y2='100%25'%3E%3Cstop offset='0%25' style='stop-color:%23f3f4f6;stop-opacity:1' /%3E%3Cstop offset='100%25' style='stop-color:%23e5e7eb;stop-opacity:1' /%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='100%25' height='100%25' fill='url(%23grad)' rx='8'/%3E%3Ctext x='50%25' y='45%25' dominant-baseline='middle' text-anchor='middle' fill='%239ca3af' font-family='system-ui' font-size='14' font-weight='500'%3ENo Cover%3C/text%3E%3Ctext x='50%25' y='55%25' dominant-baseline='middle' text-anchor='middle' fill='%236b7280' font-family='system-ui' font-size='24'%3E📖%3C/text%3E%3C/svg%3E`
}

export default function BookCard({ book }) {
  // =================================================================
  // FIX: This is the logic block that was missing.
  // We define all the variables the component needs right here.
  // =================================================================
  const dispatch = useDispatch()
  const favorites = useSelector(state => state.favorites.items)

  // Check if the current book is in the favorites list
  // Note: Your favorites slice now stores objects {key, title, ...}, so we check by key
  const isFavorite = favorites.some(item => item.key === book.key)
  
  // Call the helper function to get the cover URL string
  const coverUrl = getCoverUrl(book)
  
  // Safely get book properties with fallbacks
  const authors = book.author_name || []
  const year = book.first_publish_year
  const title = book.title || 'Unknown Title'
  // =================================================================
  // End of fix
  // =================================================================

  return (
    <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 group flex flex-col">
      {/* Book Cover */}
      <div className="relative aspect-[2/3] bg-gray-100">
        <img
          src={coverUrl || getPlaceholderSvg()}
          alt={`Cover of ${title}`}
          className="w-full h-full object-cover rounded-t-xl transition-transform duration-300 group-hover:scale-105"
          onError={(e) => {
            e.currentTarget.src = getPlaceholderSvg()
          }}
          loading="lazy"
        />
        
        {/* Favorite Button Overlay */}
        <button
          // Pass the whole book object to toggleFavorite as required by the updated slice
          onClick={() => dispatch(toggleFavorite(book))}
          className={`absolute top-3 right-3 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200 shadow-lg transform group-hover:scale-110 ${
            isFavorite 
              ? 'bg-yellow-400 text-white hover:bg-yellow-500' 
              : 'bg-white/80 backdrop-blur-sm text-gray-400 hover:text-yellow-500 hover:bg-white'
          }`}
          title={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
        >
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
          </svg>
        </button>

        {/* Year Badge */}
        {year && (
          <div className="absolute bottom-3 left-3 bg-black/70 text-white text-xs px-2 py-1 rounded-full backdrop-blur-sm">
            {year}
          </div>
        )}
      </div>
      
      {/* Book Info */}
      <div className="p-4 flex flex-col flex-grow">
        <h3 className="font-bold text-gray-800 text-sm line-clamp-2 mb-1 group-hover:text-indigo-600 transition-colors" title={title}>
          {title}
        </h3>
        
        {authors.length > 0 && (
          <p className="text-xs text-gray-500 line-clamp-2 mb-3">
            by {authors.slice(0, 2).join(', ')}
            {authors.length > 2 && ` +${authors.length - 2} more`}
          </p>
        )}
        
        <div className="mt-auto"> {/* Pushes the button to the bottom */}
          {book.edition_count && (
            <p className="text-xs text-gray-400 mb-3 text-center">
              {book.edition_count} edition{book.edition_count > 1 ? 's' : ''}
            </p>
          )}
          
          <button
            onClick={() => dispatch(openDetails(book.key))}
            className="w-full bg-indigo-600 text-white text-sm font-semibold py-2.5 rounded-lg hover:bg-indigo-700 focus:outline-none focus:ring-4 focus:ring-indigo-200 transition-all duration-200 transform hover:scale-105"
          >
            View Details
          </button>
        </div>
      </div>
    </div>
  )
}