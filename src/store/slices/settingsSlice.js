import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  theme: 'light',
  baseCurrency: 'USD',
  preferredCurrency: 'EUR',
  categoryBudgets: {
    Food: 200,
    Transport: 150,
    Bills: 300,
    Shopping: 180,
  },
  reminderEnabled: false,
  reminderHour: 20,
  reminderMinute: 0,
  reminderId: null,
};

const settingsSlice = createSlice({
  name: 'settings',
  initialState,
  reducers: {
    toggleTheme: (state) => {
      state.theme = state.theme === 'light' ? 'dark' : 'light';
    },
    setBaseCurrency: (state, action) => {
      state.baseCurrency = action.payload;
    },
    setPreferredCurrency: (state, action) => {
      state.preferredCurrency = action.payload;
    },
    setCategoryBudget: (state, action) => {
      const { category, amount } = action.payload;
      if (!category) {
        return;
      }
      state.categoryBudgets[category] = Number(amount) || 0;
    },
    setReminderEnabled: (state, action) => {
      state.reminderEnabled = action.payload;
    },
    setReminderTime: (state, action) => {
      const { hour, minute } = action.payload;
      state.reminderHour = Number(hour);
      state.reminderMinute = Number(minute);
    },
    setReminderId: (state, action) => {
      state.reminderId = action.payload;
    },
  },
});

export const {
  toggleTheme,
  setBaseCurrency,
  setPreferredCurrency,
  setCategoryBudget,
  setReminderEnabled,
  setReminderTime,
  setReminderId,
} = settingsSlice.actions;
export default settingsSlice.reducer;
