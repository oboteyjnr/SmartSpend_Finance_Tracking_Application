import AsyncStorage from '@react-native-async-storage/async-storage';
import { combineReducers, configureStore } from '@reduxjs/toolkit';
import { persistReducer, persistStore } from 'redux-persist';
import categoriesReducer from './slices/categoriesSlice';
import expensesReducer from './slices/expensesSlice';
import settingsReducer from './slices/settingsSlice';

const rootReducer = combineReducers({
  expenses: expensesReducer,
  categories: categoriesReducer,
  settings: settingsReducer,
});

const persistConfig = {
  key: 'smartspend',
  storage: AsyncStorage,
  whitelist: ['expenses', 'categories', 'settings'],
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['persist/PERSIST', 'persist/REHYDRATE'],
      },
    }),
});

export const persistor = persistStore(store);
