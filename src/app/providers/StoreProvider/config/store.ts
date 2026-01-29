import { configureStore, type ReducersMapObject } from '@reduxjs/toolkit';
import type { StateSchema } from './StateSchema.ts';
import { counterReducer } from '../../../../entitiess/Counter';

export function createReduxStore(
    initialState?: StateSchema,

){

    const rootReducers: ReducersMapObject<StateSchema> = {
        counter:counterReducer,
    };

    const store = configureStore({
        reducer:rootReducers,
        preloadedState: initialState,
    });
    return store;
}


export type AppDispatch = ReturnType<typeof createReduxStore>['dispatch'];


