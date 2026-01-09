import { createSlice } from '@reduxjs/toolkit'

export const servicesSlice = createSlice({
  name: 'services',
  initialState: {
    list: [],
    loading: false,
    error: null
  },
  reducers: {
    setServices: (state, action) => {
      state.list = Array.isArray(action.payload)
        ? action.payload
        : action.payload
          ? [action.payload]
          : []

      state.loading = false
    },
    setLoading: (state) => {
      state.loading = true
    },
    setError: (state, action) => {
      state.loading = false
      state.error = action.payload
    }
  }
})

export const { setServices, setLoading, setError } = servicesSlice.actions
export default servicesSlice.reducer
