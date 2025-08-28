// Open Library API utilities and constants

export const API_BASE_URL = 'https://openlibrary.org'
export const COVERS_BASE_URL = 'https://covers.openlibrary.org'

// Common API headers
export const getApiHeaders = () => ({
  'User-Agent': 'BookFinder/1.0 (Educational Project)',
  'Accept': 'application/json',
})

// Build cover URL from different identifiers
export const buildCoverUrl = (identifier, type = 'id', size = 'M') => {
  if (!identifier) return null
  
  const validSizes = ['S', 'M', 'L']
  const validTypes = ['id', 'isbn', 'olid']
  
  if (!validSizes.includes(size)) size = 'M'
  if (!validTypes.includes(type)) type = 'id'
  
  return `${COVERS_BASE_URL}/b/${type}/${identifier}-${size}.jpg`
}

// Format author names
export const formatAuthors = (authors, maxDisplay = 2) => {
  if (!authors || authors.length === 0) return 'Unknown Author'
  
  const displayAuthors = authors.slice(0, maxDisplay)
  let result = displayAuthors.join(', ')
  
  if (authors.length > maxDisplay) {
    result += ` +${authors.length - maxDisplay} more`
  }
  
  return result
}

// Clean and format book title
export const formatTitle = (title) => {
  if (!title || typeof title !== 'string') return 'Unknown Title'
  return title.trim()
}

// Format year for display
export const formatYear = (year) => {
  if (!year) return ''
  return `(${year})`
}

// Extract description from various formats
export const extractDescription = (description) => {
  if (!description) return 'No description available.'
  
  if (typeof description === 'string') {
    return description.trim()
  }
  
  if (description.value) {
    return description.value.trim()
  }
  
  if (Array.isArray(description) && description.length > 0) {
    return description[0].trim()
  }
  
  return 'No description available.'
}

// Debounce function for search input
export const debounce = (func, wait) => {
  let timeout
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout)
      func(...args)
    }
    clearTimeout(timeout)
    timeout = setTimeout(later, wait)
  }
}
