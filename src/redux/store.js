// creating the store 
// importing the configure store api
import { configureStore} from '@reduxjs/toolkit'
import counterReducer from '../feature/Counterslice'

// exporting the store 
export const store = configureStore({
  // register reducer in store 
  reducer: {
    counter:counterReducer
  },
})