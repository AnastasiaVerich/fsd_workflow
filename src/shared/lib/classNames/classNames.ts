export type Mods = Record<string, boolean | string | undefined>

export function classNames(
    cls: string, // Название класса, обычно сразу в компоненте назначается
    mods: Mods = {}, // классы, которые применяются в зависимости от ситуации
    // доп классы, которые обычно передаются в компоненту через props
    additional: Array<string | undefined> = [],
) {

    return [
        cls,
        ...Object.keys(mods)
            .filter(key => mods[key])
            .map(key => key), 
        ...additional,

    ].join(' ');
}