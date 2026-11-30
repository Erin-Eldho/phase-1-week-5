export function memoize<TThis, TInput, TResult>(fn: (this: TThis, input: TInput) => TResult):
(this: TThis, input: TInput) => TResult {
    const cache = new Map<TInput, TResult>();
    return function (this: TThis, input: TInput): TResult {
        if (cache.has(input)) {
            return cache.get(input) as TResult;
        }
        const result = fn.call(this, input);
        cache.set(input, result);
        return result;
    };
}
