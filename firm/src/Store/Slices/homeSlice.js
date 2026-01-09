import { createSlice } from '@reduxjs/toolkit'

export const homeSlice = createSlice({
  name: 'home',
  initialState: {
    info: [],
    detail: null, // добавить для детальной информации
    loading: false,
    detailLoading: false, // добавить
    error: null
  },
  reducers: {
    setHomeInfo: (state, action) => {
      state.info = Array.isArray(action.payload)
        ? action.payload
        : action.payload
          ? [action.payload]
          : []
      state.loading = false
    },
    setHomeDetail: (state, action) => { // новый reducer
      state.detail = action.payload
      state.detailLoading = false
    },
    setHomeLoading: (state) => {
      state.loading = true
    },
    setHomeDetailLoading: (state) => { // новый reducer
      state.detailLoading = true
    },
    setHomeError: (state, action) => {
      state.error = action.payload
      state.loading = false
    },
    setHomeDetailError: (state, action) => { // новый reducer
      state.error = action.payload
      state.detailLoading = false
    },
    clearHomeDetail: (state) => { // новый reducer
      state.detail = null
    }
  }
})

export const { 
  setHomeInfo, 
  setHomeLoading, 
  setHomeError,
  setHomeDetail,
  setHomeDetailLoading,
  setHomeDetailError,
  clearHomeDetail
} = homeSlice.actions

export default homeSlice.reducer