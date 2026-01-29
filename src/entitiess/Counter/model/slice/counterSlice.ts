import { bindActionCreators, createSlice } from '@reduxjs/toolkit';
import type { CounterSchema } from '../types/counterSchema.ts';
import { useDispatch } from 'react-redux';
import { useMemo } from 'react';


const initialCounter: CounterSchema = {
    value: 0,
};
export const counterSlice = createSlice({
    name: 'counter',
    initialState: initialCounter,
    reducers: {
        increment: (state) => {
            state.value += 1;
        },
        decrement: (state) => {
            state.value -= 1;
        },
        reset: (state) => {
            state.value = 0;
        },
    },
});

export const {
    actions: counterActions,
    reducer: counterReducer,
} = counterSlice;

export const useCounterActions = () => {
    const dispatch = useDispatch();
    return useMemo(() => bindActionCreators(counterSlice.actions, dispatch), [dispatch]);
};