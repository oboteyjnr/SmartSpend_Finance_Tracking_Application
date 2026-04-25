import { createSlice, nanoid } from '@reduxjs/toolkit';

const initialState = {
  items: [
    {
      id: nanoid(),
      title: 'Lunch Meal',
      amount: 12.5,
      category: 'Food',
      date: new Date().toISOString(),
      currency: 'USD',
    },
    {
      id: nanoid(),
      title: 'Taxi Ride',
      amount: 21,
      category: 'Transport',
      date: new Date(Date.now() - 86400000).toISOString(),
      currency: 'USD',
    },
  ],
};

const expensesSlice = createSlice({
  name: 'expenses',
  initialState,
  reducers: {
    addExpense: {
      reducer: (state, action) => {
        state.items.unshift(action.payload);
      },
      prepare: (expense) => ({
        payload: {
          id: nanoid(),
          ...expense,
          amount: Number(expense.amount),
          date: expense.date || new Date().toISOString(),
        },
      }),
    },
    editExpense: (state, action) => {
      const { id, updates } = action.payload;
      const expense = state.items.find((item) => item.id === id);
      if (expense) {
        Object.assign(expense, {
          ...updates,
          amount: updates.amount !== undefined ? Number(updates.amount) : expense.amount,
        });
      }
    },
    deleteExpense: (state, action) => {
      state.items = state.items.filter((item) => item.id !== action.payload);
    },
  },
});

export const { addExpense, editExpense, deleteExpense } = expensesSlice.actions;
export default expensesSlice.reducer;
