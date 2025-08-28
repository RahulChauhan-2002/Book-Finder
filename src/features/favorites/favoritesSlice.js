import { createSlice } from "@reduxjs/toolkit";

// Load favorites from localStorage on initialization
const loadFavoritesFromStorage = () => {
  try {
    const stored = localStorage.getItem("bookFinder-favorites");
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.warn("Failed to load favorites from localStorage:", error);
    return [];
  }
};

// Save favorites to localStorage
const saveFavoritesToStorage = (favorites) => {
  try {
    localStorage.setItem("bookFinder-favorites", JSON.stringify(favorites));
  } catch (error) {
    console.warn("Failed to save favorites to localStorage:", error);
  }
};

const initialState = {
  items: loadFavoritesFromStorage(), // items will now be objects: {key, title, cover_i}
};

const favoritesSlice = createSlice({
  name: "favorites",
  initialState,
  reducers: {
    toggleFavorite: (state, action) => {
      const book = action.payload; // Expect a book object now
      const existingIndex = state.items.findIndex(
        (item) => item.key === book.key
      );

      if (existingIndex >= 0) {
        state.items.splice(existingIndex, 1);
      } else {
        // Store a minimal object, not the whole book data
        state.items.push({
          key: book.key,
          title: book.title,
          cover_i: book.cover_i,
        });
      }

      saveFavoritesToStorage(state.items);
    },
    clearFavorites: (state) => {
      state.items = [];
      saveFavoritesToStorage([]);
    },
  },
});

export const { toggleFavorite, clearFavorites } = favoritesSlice.actions;
export default favoritesSlice.reducer;
