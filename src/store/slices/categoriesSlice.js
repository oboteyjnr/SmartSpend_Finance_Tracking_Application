import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  items: ['Food', 'Transport', 'Bills', 'Shopping', 'Health', 'Entertainment'],
};

const categoriesSlice = createSlice({
  name: 'categories',
  initialState,
  reducers: {
    addCategory: (state, action) => {
      const category = action.payload?.trim();
      if (category && !state.items.includes(category)) {
        state.items.push(category);
      }
    },
    removeCategory: (state, action) => {
      state.items = state.items.filter((item) => item !== action.payload);
    },
  },
});

export const { addCategory, removeCategory } = categoriesSlice.actions;
export default categoriesSlice.reducer;
