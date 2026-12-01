export {};

// 1. IsArray: Check whether a type is an array
type IsArray<T> = T extends any[] ? true : false;


// 2. Flatten: Extract the element type from an array
type Flatten<T> = T extends Array<infer Item> ? Item : T;


// 3. Awaited: Recursively unwrap promise types
type Awaited<T> = T extends Promise<infer U> ? Awaited<U> : T;


// 4. Parameters: Extract function parameter types
type Parameters<T> = T extends (...args: infer P) => any ? P : never;


// 5. ReturnType: Extract function return type
type ReturnType<T> = T extends (...args: any[]) => infer R ? R : never;


// 6. Test IsArray
type TestArray = IsArray<string[]>;
type TestNotArray = IsArray<number>;
const isArrayResult: TestArray = true;
const isNotArrayResult: TestNotArray = false;


// 7. Test Flatten
type StringArray = Flatten<string[]>;
type NumberType = Flatten<number>;
const flattenedString: StringArray = "Hello";
const flattenedNumber: NumberType = 100;


// 8. Test Awaited
type PromiseString = Awaited<Promise<string>>;
type NestedPromise = Awaited<Promise<Promise<number>>>;
const awaitedString: PromiseString = "Hello";
const awaitedNumber: NestedPromise = 100;


// 9. Test Parameters
function createUser(name: string, age: number): string {
    return `${name} is ${age} years old`;
}
type CreateUserParams = Parameters<typeof createUser>;
const userParams: CreateUserParams = ["Erin", 21];


// 10. Test ReturnType
type CreateUserReturn = ReturnType<typeof createUser>;
const userReturn: CreateUserReturn = "Erin is 21 years old";

console.log("IsArray:", isArrayResult, isNotArrayResult);
console.log("Flatten:", flattenedString, flattenedNumber);
console.log("Awaited:", awaitedString, awaitedNumber);
console.log("Parameters:", userParams);
console.log("ReturnType:", userReturn);
