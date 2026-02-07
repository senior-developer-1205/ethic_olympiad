import { combineReducers, configureStore } from '@reduxjs/toolkit';
import { useDispatch, useSelector, TypedUseSelectorHook } from 'react-redux';
import managementAuthSlice from './slices/managementAuthSlice';
import judgeAuthSlice from './slices/judgeAuthSlice';

const rootReducer = combineReducers({
    managementAuth: managementAuthSlice,
    judgeAuth: judgeAuthSlice,
  })

// Create the Redux store
const store = configureStore({
  reducer: rootReducer,
});

// Define custom hooks for accessing the store
export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch;
export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;

export default store;
