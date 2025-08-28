import { configureStore } from '@reduxjs/toolkit'
import searchReducer from '../features/search/searchSlice'
import favoritesReducer from '../features/favorites/favoritesSlice'
import uiReducer from '../features/ui/uiSlice'

export const store = configureStore({
  reducer: {
    search: searchReducer,
    favorites: favoritesReducer,
    ui: uiReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['persist/PERSIST'],
      },
    }),
})

export default store
