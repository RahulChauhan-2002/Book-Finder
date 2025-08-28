import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { setQuery, setSort, fetchBooks, clearResults } from './searchSlice'

export default function SearchBar() {
  const dispatch = useDispatch()
  const { loading } = useSelector(state => state.search)
  
  // The form uses its own local state, initialized to be empty.
  const [formData, setFormData] = useState({
    title: '',
    author: '',
    subject: '',
    language: '',
    yearFrom: '',
    yearTo: '',
    sort: 'relevance'
  })

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    dispatch(setQuery({
      title: formData.title.trim(),
      author: formData.author.trim(),
      subject: formData.subject.trim(),
      language: formData.language.trim(),
      yearFrom: formData.yearFrom.trim(),
      yearTo: formData.yearTo.trim(),
    }))
    dispatch(setSort(formData.sort))
    dispatch(fetchBooks())
  }

  const handleClear = () => {
    const emptyForm = {
      title: '', author: '', subject: '', language: '', yearFrom: '', yearTo: '', sort: 'relevance'
    }
    setFormData(emptyForm)
    dispatch(setQuery({
      title: '', author: '', subject: '', language: '', yearFrom: '', yearTo: ''
    }))
    dispatch(setSort('relevance'))
    dispatch(clearResults())
  }

  return (
    <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
      <div className="bg-gradient-to-r from-indigo-500 to-purple-600 px-8 py-6">
        <h2 className="text-2xl font-bold text-white mb-2">🔍 Advanced Book Search</h2>
        <p className="text-indigo-100">Find your next great read with our powerful search filters</p>
      </div>

      <form onSubmit={handleSubmit} className="p-8">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {/* Title Field */}
          <div className="lg:col-span-2">
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              📖 Book Title
            </label>
            <input
              type="text"
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-4 focus:ring-indigo-100 focus:border-indigo-500 transition-all duration-200 text-gray-800"
              placeholder="e.g., Dune, The Hobbit"
              value={formData.title}
              onChange={(e) => handleInputChange('title', e.target.value)}
            />
          </div>

          {/* Author Field */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              ✍️ Author
            </label>
            <input
              type="text"
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-4 focus:ring-indigo-100 focus:border-indigo-500 transition-all duration-200 text-gray-800"
              placeholder="e.g., J.R.R. Tolkien"
              value={formData.author}
              onChange={(e) => handleInputChange('author', e.target.value)}
            />
          </div>

          {/* Subject Field */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              🏷️ Subject/Genre
            </label>
            <input
              type="text"
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-4 focus:ring-indigo-100 focus:border-indigo-500 transition-all duration-200 text-gray-800"
              placeholder="e.g., fantasy, science, history"
              value={formData.subject}
              onChange={(e) => handleInputChange('subject', e.target.value)}
            />
          </div>

          {/* Language Field */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              🌍 Language
            </label>
            <input
              type="text"
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-4 focus:ring-indigo-100 focus:border-indigo-500 transition-all duration-200 text-gray-800"
              placeholder="eng, spa, fre (ISO 639-1)"
              value={formData.language}
              onChange={(e) => handleInputChange('language', e.target.value)}
            />
          </div>

          {/* Year Range */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              📅 Year Range
            </label>
            <div className="grid grid-cols-2 gap-3">
              <input
                type="number"
                className="px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-4 focus:ring-indigo-100 focus:border-indigo-500 transition-all duration-200 text-gray-800"
                placeholder="From"
                value={formData.yearFrom}
                onChange={(e) => handleInputChange('yearFrom', e.target.value)}
              />
              <input
                type="number"
                className="px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-4 focus:ring-indigo-100 focus:border-indigo-500 transition-all duration-200 text-gray-800"
                placeholder="To"
                value={formData.yearTo}
                onChange={(e) => handleInputChange('yearTo', e.target.value)}
              />
            </div>
          </div>

          {/* Sort Field */}
          <div className="lg:col-span-3">
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              🔄 Sort By
            </label>
            <select
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-4 focus:ring-indigo-100 focus:border-indigo-500 transition-all duration-200 text-gray-800 bg-white"
              value={formData.sort}
              onChange={(e) => handleInputChange('sort', e.target.value)}
            >
              <option value="relevance">Most Relevant</option>
              <option value="new">Newest First</option>
              <option value="old">Oldest First</option>
            </select>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-4 mt-8 pt-6 border-t border-gray-200">
          <button
            type="submit"
            disabled={loading}
            className="flex-1 bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:from-indigo-700 hover:to-purple-700 focus:outline-none focus:ring-4 focus:ring-indigo-200 disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-105 transition-all duration-200 shadow-lg"
          >
            {loading ? (
              <div className="flex items-center justify-center space-x-2">
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                <span>Searching...</span>
              </div>
            ) : (
              <div className="flex items-center justify-center space-x-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <span>Search Books</span>
              </div>
            )}
          </button>
          <button
            type="button"
            onClick={handleClear}
            className="px-6 py-4 text-gray-600 border-2 border-gray-300 rounded-xl font-semibold hover:bg-gray-50 hover:border-gray-400 focus:outline-none focus:ring-4 focus:ring-gray-200 transition-all duration-200"
          >
            Clear All
          </button>
        </div>
      </form>
    </div>
  )
}