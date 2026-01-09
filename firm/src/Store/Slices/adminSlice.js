import { createSlice } from '@reduxjs/toolkit'

export const adminSlice = createSlice({
  name: 'admin',
  initialState: {
    isLoggedIn: false,
    loading: false,
    error: null
  },
  reducers: {
    setLoading: (state) => { state.loading = true },
    setError: (state, action) => { state.loading = false; state.error = action.payload },
    loginSuccess: (state) => { state.loading = false; state.isLoggedIn = true },
    logout: (state) => { state.isLoggedIn = false }
  }
})

export const { setLoading, setError, loginSuccess, logout } = adminSlice.actions
export default adminSlice.reducer
