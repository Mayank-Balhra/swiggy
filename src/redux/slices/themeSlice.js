import { createSlice } from '@reduxjs/toolkit'

export const themeSlice = createSlice({
  name: 'theme',
  initialState:{
     darkMode : false
  },
  reducers: {
    toggleTheme:(state,action)=> {
        state.darkMode =  !state.darkMode
    }
  },
})

// Action creators are generated for each case reducer function
export const { toggleTheme } = themeSlice.actions

export default themeSlice.reducer