import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchBooks } from '../features/search/searchSlice';
import SearchBar from '../features/search/SearchBar';
import ResultsGrid from '../features/search/ResultsGrid';
import Pagination from '../features/search/Pagination';
import FavoritesBar from '../features/favorites/FavoritesBar';

// Skeleton Loader Components
const SkeletonCard = () => (
  <div className="bg-white rounded-xl shadow-md border border-gray-100 animate-pulse">
    <div className="aspect-[2/3] bg-gray-200 rounded-t-xl"></div>
    <div className="p-4 space-y-3">
      <div className="h-4 bg-gray-200 rounded w-3/4"></div>
      <div className="h-3 bg-gray-200 rounded w-1/2"></div>
      <div className="h-10 bg-gray-300 rounded-lg mt-2"></div>
    </div>
  </div>
);

const SkeletonGrid = () => (
  <div>
    <div className="h-12 bg-gray-200 rounded-lg w-1/3 mb-8 animate-pulse"></div>
    <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6">
      {Array.from({ length: 12 }).map((_, i) => <SkeletonCard key={i} />)}
    </div>
  </div>
);

export default function SearchPage() {
  const dispatch = useDispatch();
  const { loading, error, results, numFound, page, limit, query } = useSelector(state => state.search);

  // Fetch books when the component mounts if no results are present
  useEffect(() => {
    if (results.length === 0) {
      dispatch(fetchBooks());
    }
  }, [dispatch, results.length]);

  // Logic to determine if we are showing the default/featured results
  const isDefaultView =
    query.subject === 'popular science' &&
    !query.title &&
    !query.author &&
    results.length > 0;

  return (
    <main className="max-w-7xl mx-auto px-4 py-12 space-y-12">
      <SearchBar />
      <FavoritesBar />

      {error && (
        <div className="bg-red-50 border border-red-200 rounded-2xl p-8 shadow-md">
          {/* ... error content */}
        </div>
      )}

      {loading && <SkeletonGrid />}

      {!loading && results.length === 0 && !error && (
        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-16 text-center">
            <h2 className="text-2xl font-bold text-gray-700">No books found.</h2>
            <p className="text-gray-500 mt-2">Try adjusting your search terms to find what you're looking for.</p>
        </div>
      )}

      {!loading && results.length > 0 && (
        <div className="space-y-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 bg-green-50/50 border border-green-200 rounded-2xl">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <h2 className="text-xl font-bold text-green-800">
                  Found {numFound.toLocaleString()} books
                </h2>
                <p className="text-sm text-green-600">
                  Showing results for page {page}
                </p>
              </div>
            </div>
          </div>

          <ResultsGrid items={results} isDefaultView={isDefaultView} />
          <Pagination total={numFound} page={page} limit={limit} />
        </div>
      )}
    </main>
  );
}