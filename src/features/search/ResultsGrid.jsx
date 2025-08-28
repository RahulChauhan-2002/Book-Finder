import React from 'react'
import BookCard from '../book/BookCard'

export default function ResultsGrid({ items, isDefaultView }) {
  if (!items || items.length === 0) {
    return null
  }

  // Dynamically set the title and subtitle based on the context
  const title = isDefaultView ? "Featured Books" : "Search Results";
  const subtitle = isDefaultView 
    ? "Explore some popular books to get you started" 
    : "Discover your next favorite book from our collection";

  return (
    <div>
      <h3 className="text-3xl font-bold text-gray-800 mb-2">{title}</h3>
      <p className="text-gray-500 mb-8">{subtitle}</p>
      
      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6">
        {items.map((book, index) => (
          <BookCard key={book.key || index} book={book} />
        ))}
      </div>
    </div>
  )
}