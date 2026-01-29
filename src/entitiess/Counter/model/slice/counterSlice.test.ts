import type { CounterSchema } from '../types/counterSchema.ts';
import { counterActions, counterReducer } from './counterSlice.ts';

describe('counterSlice.test.ts', () => {
    test('decrement', () => {
 
        const state: CounterSchema = { value: 10 };
        expect(counterReducer(state, counterActions.decrement())).toEqual({
            value: 9,
        });

    });
    test('increment', () => {

        const state: CounterSchema = { value: 10 };
        expect(counterReducer(state, counterActions.increment())).toEqual({
            value: 11,
        });

    });
});