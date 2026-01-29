import type { CounterSchema } from '../../../../entitiess/Counter';

export interface StateSchema {
    counter:CounterSchema
}

export type StateSchemaKey = keyof StateSchema
export type MountedReducers = OptionalRecord<StateSchemaKey, boolean>