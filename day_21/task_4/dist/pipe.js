function validateFunctions(functions) {
    for (const fn of functions) {
        if (typeof fn !== "function") {
            throw new TypeError("All arguments must be functions");
        }
    }
}
export function pipe(...functions) {
    validateFunctions(functions);
    return function (value) {
        return functions.reduce((result, fn) => fn(result), value);
    };
}
