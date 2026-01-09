import { createSlice } from '@reduxjs/toolkit'

export const companySlice = createSlice({
  name: 'company',
  initialState: {
    info: [],
    detail: null, // добавить
    loading: false,
    detailLoading: false, // добавить
    error: null
  },
  reducers: {
    setCompanyInfo: (state, action) => {
      state.info = Array.isArray(action.payload)
        ? action.payload
        : action.payload
          ? [action.payload]
          : []
      state.loading = false
    },
    setCompanyDetail: (state, action) => { // новый
      state.detail = action.payload
      state.detailLoading = false
    },
    setLoading: (state) => {
      state.loading = true
    },
    setDetailLoading: (state) => { // новый
      state.detailLoading = true
    },
    setError: (state, action) => {
      state.error = action.payload
      state.loading = false
    },
    setDetailError: (state, action) => { // новый
      state.error = action.payload
      state.detailLoading = false
    },
    clearCompanyDetail: (state) => { // новый
      state.detail = null
    }
  }
})

export const { 
  setCompanyInfo, 
  setLoading, 
  setError,
  setCompanyDetail,
  setDetailLoading,
  setDetailError,
  clearCompanyDetail
} = companySlice.actions

export default companySlice.reducer