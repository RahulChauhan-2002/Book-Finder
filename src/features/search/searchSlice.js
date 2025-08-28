import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'

// Define a default query object that will run on the first load.
// You can change 'popular science' to any subject you like (e.g., 'classic literature', 'fantasy', 'history').
const defaultQuery = {
  subject: 'popular science',
  title: '',
  author: '', 
  language: '',
  yearFrom: '',
  yearTo: ''
};

const initialState = {
  query: defaultQuery, // Use the default query for the initial state
  sort: 'relevance',
  page: 1,
  limit: 20,
  loading: true, // Set initial loading to true to show skeletons while default books are fetched
  error: null,
  results: [],
  numFound: 0,
  selectedWork: null,
  workLoading: false,
  workError: null,
}

// Build Solr query string from form inputs
const buildQuery = (queryObj) => {
  const parts = []
  
  if (queryObj.title?.trim()) {
    parts.push(`title:${encodeURIComponent(queryObj.title.trim())}`)
  }
  if (queryObj.author?.trim()) {
    parts.push(`author:${encodeURIComponent(queryObj.author.trim())}`)
  }
  if (queryObj.subject?.trim()) {
    parts.push(`subject:${encodeURIComponent(queryObj.subject.trim())}`)
  }
  if (queryObj.language?.trim()) {
    parts.push(`language:${encodeURIComponent(queryObj.language.trim())}`)
  }
  if (queryObj.yearFrom?.trim() || queryObj.yearTo?.trim()) {
    const from = queryObj.yearFrom?.trim() || '*'
    const to = queryObj.yearTo?.trim() || '*'
    parts.push(`first_publish_year:[${from} TO ${to}]`)
  }
  
  return parts.length ? parts.join(' ') : 'books'
}

export const fetchBooks = createAsyncThunk(
  'search/fetchBooks',
  async (_, { getState, rejectWithValue }) => {
    try {
      const state = getState().search
      const { query, sort, page, limit } = state
      
      const q = buildQuery(query)
      const fields = [
        'key', 'title', 'author_name', 'cover_i', 'first_publish_year',
        'language', 'subject', 'edition_count', 'publisher'
      ].join(',')
      
      const sortParam = sort === 'relevance' ? '' : sort
      const url = `https://openlibrary.org/search.json?q=${q}&fields=${fields}&sort=${sortParam}&limit=${limit}&page=${page}`
      
      const response = await fetch(url, {
        headers: {
          'User-Agent': 'BookFinder/1.0 (Educational Project)'
        }
      })
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }
      
      const data = await response.json()
      
      return {
        docs: data.docs || [],
        numFound: data.numFound || 0,
      }
    } catch (error) {
      return rejectWithValue(error.message)
    }
  }
)

export const fetchWorkDetails = createAsyncThunk(
  'search/fetchWorkDetails',
  async (workKey, { rejectWithValue }) => {
    try {
      const url = `https://openlibrary.org${workKey}.json`
      const response = await fetch(url, {
        headers: {
          'User-Agent': 'BookFinder/1.0 (Educational Project)'
        }
      })
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }
      
      const data = await response.json()
      return data
    } catch (error) {
      return rejectWithValue(error.message)
    }
  }
)

const searchSlice = createSlice({
  name: 'search',
  initialState,
  reducers: {
    setQuery: (state, action) => {
      state.query = { ...state.query, ...action.payload }
      state.page = 1
    },
    setSort: (state, action) => {
      state.sort = action.payload
      state.page = 1
    },
    setPage: (state, action) => {
      state.page = action.payload
    },
    setLimit: (state, action) => {
      state.limit = action.payload
      state.page = 1
    },
    clearResults: (state) => {
      state.results = []
      state.numFound = 0
      state.error = null
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchBooks.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchBooks.fulfilled, (state, action) => {
        state.loading = false
        state.results = action.payload.docs
        state.numFound = action.payload.numFound
      })
      .addCase(fetchBooks.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload || action.error.message
      })
      .addCase(fetchWorkDetails.pending, (state) => {
        state.workLoading = true
        state.workError = null
        state.selectedWork = null
      })
      .addCase(fetchWorkDetails.fulfilled, (state, action) => {
        state.workLoading = false
        state.selectedWork = action.payload
      })
      .addCase(fetchWorkDetails.rejected, (state, action) => {
        state.workLoading = false
        state.workError = action.payload || action.error.message
      })
  },
})

export const { setQuery, setSort, setPage, setLimit, clearResults } = searchSlice.actions
export default searchSlice.reducer