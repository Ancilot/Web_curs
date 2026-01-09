import { configureStore } from '@reduxjs/toolkit'
import companyReducer from '../store/Slices/companySlice'
import servicesReducer from '../store/Slices/servicesSlice'
import contactsReducer from '../store/Slices/contactsSlice'
import adminReducer from '../store/Slices/adminSlice'
import homeReducer from '../Store/Slices/homeSlice'

export default configureStore({
  reducer: {
    company: companyReducer,
    services: servicesReducer,
    contacts: contactsReducer,
    admin: adminReducer,
     home: homeReducer
  }
})
