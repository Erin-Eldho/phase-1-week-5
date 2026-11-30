export function debounce<TThis, TArgs extends unknown[]> 
(fn: (this: TThis, ...args: TArgs) => void, delay: number): 
(this: TThis, ...args: TArgs) => void {
    let timeoutId: ReturnType<typeof setTimeout> | undefined;
    return function (this: TThis, ...args: TArgs): void {
        const context = this;
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => {
            fn.apply(context, args);
        }, delay);
    };
}
