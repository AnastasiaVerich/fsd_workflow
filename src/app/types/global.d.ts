type OptionalRecord<K extends keyof any, T> = {
    [ley in K]?: T
}

type DeepPartial<T> = T extends object
    ? {
        [ley in keyof T]?:DeepPartial<T[key]>
    } : T