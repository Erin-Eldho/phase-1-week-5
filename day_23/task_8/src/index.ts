export {};

// Sealed - class decorator
function sealed(constructor: Function): void {
    Object.seal(constructor.prototype);
    Object.seal(constructor);
}

// Log - method decorator
function log(_target: object, propertyKey: string, descriptor: PropertyDescriptor): void {
    const originalMethod = descriptor.value as (...args: unknown[]) => unknown;
    descriptor.value = function (...args: unknown[]): unknown {
        console.log("Method:", propertyKey);
        console.log("Arguments:", args);
        const result = originalMethod.apply(this, args);
        console.log("Return Value:", result);
        return result;
    };
}

// Apply decorators to the User class
@sealed
class User {
    constructor(
        public name: string,
        public age: number
    ) {}
    @log
    getDetails(): string {
        return `${this.name} is ${this.age} years old.`;
    }
}

// Verify decorator behaviour
const user = new User("Erin", 21);
console.log("User Details:", user.getDetails());

// Verify sealed prototype
console.log("Prototype Sealed:", Object.isSealed(User.prototype));

// Verify sealed constructor
console.log("Constructor Sealed:", Object.isSealed(User));

// Verify adding properties is prevented
console.log("Add Property:", Reflect.set(User.prototype, "email", "erin@example.com"));
// Verify deleting an existing property is prevented
console.log("Delete Method:", Reflect.deleteProperty(User.prototype, "getDetails"));
