const firstCharToUpperCase = ([firstChar = '', ...rest]: string) => [firstChar.toUpperCase(), ...rest].join("")

type Modifier = string | Record<string, number | string | boolean>

const getModifiers = (modifier: Modifier | Modifier[]): string[] => {
    if (Array.isArray(modifier)) {
        return modifier.reduce<string[]>((modifiers, modifier) => {
            return [...modifiers, ...getModifiers(modifier)]
        }, [])
    }
    else {
        if (typeof modifier === 'string') {
            return [modifier]
        }
        else {
            return Object.entries(modifier).map(([key, value]) => {
                if (typeof value === 'boolean') {
                    return key
                }
                else {
                    return [key, value].join("-")
                }
            })
        }
    }
}

export const createBem = (block: string, prefix = '') => {
    const base = [prefix, block].filter((item) => !!item).join("-")
    const name = base.split(/[^A-Za-z0-9]+/).map(firstCharToUpperCase).join("")
    function bem(): string[];
    function bem(element: string): string[];
    function bem(modifiers: Modifier[]): string[];
    function bem(element: string, modifier: Modifier): string[];
    function bem(element: string, modifiers: Modifier[]): string[];
    function bem(element?: string | Modifier[], modifier?: Modifier | Modifier[]) {
        const modifiers: Modifier[] = []
        const classList = [base]
        if (element) {
            if (Array.isArray(element)) {
                modifiers.push(...getModifiers(element))
            }
            else {
                classList.push(element)
                if (modifier) {
                    modifiers.push(...getModifiers(modifier))
                }
            }
        }
        const baseClass = classList.join("__")
        return [
            baseClass,
            ...modifiers.map((modifier) => [baseClass, modifier].join("--")),
        ]
    }
    return Object.freeze({
        name,
        bem,
    })
}
