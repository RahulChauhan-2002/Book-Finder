import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  detailsOpen: false,
  activeWorkKey: null,
}

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    openDetails: (state, action) => {
      state.detailsOpen = true
      state.activeWorkKey = action.payload
    },
    closeDetails: (state) => {
      state.detailsOpen = false
      state.activeWorkKey = null
    },
  },
})

export const { openDetails, closeDetails } = uiSlice.actions
export default uiSlice.reducer
