type UnaryFunction = (value: unknown) => unknown;
function validateFunctions(functions: UnaryFunction[]): void {
    for (const fn of functions) {
        if (typeof fn !== "function") {
            throw new TypeError("All arguments must be functions");
        }
    }
}

export function pipe(...functions: UnaryFunction[]): 
(value: unknown) => unknown {
    validateFunctions(functions);
    return function (value: unknown): unknown {
        return functions.reduce(
            (result, fn) => fn(result),
            value
        );
    };
}
