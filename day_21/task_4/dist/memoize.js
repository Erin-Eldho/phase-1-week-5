export function memoize(fn) {
    const cache = new Map();
    return function (input) {
        if (cache.has(input)) {
            return cache.get(input);
        }
        const result = fn.call(this, input);
        cache.set(input, result);
        return result;
    };
}
