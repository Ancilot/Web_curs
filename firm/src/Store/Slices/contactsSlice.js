import { createSlice } from '@reduxjs/toolkit'

export const contactsSlice = createSlice({
  name: 'contacts',
  initialState: {
    loading: false,
    error: null,
    success: null
  },
  reducers: {
    setLoading: (state) => { state.loading = true },
    setError: (state, action) => { state.loading = false; state.error = action.payload },
    setSuccess: (state, action) => { state.loading = false; state.success = action.payload }
  }
})

export const { setLoading, setError, setSuccess } = contactsSlice.actions
export default contactsSlice.reducer
