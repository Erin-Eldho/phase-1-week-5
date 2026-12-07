var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
// Sealed - class decorator
function sealed(constructor) {
    Object.seal(constructor.prototype);
    Object.seal(constructor);
}
// Log - method decorator
function log(_target, propertyKey, descriptor) {
    const originalMethod = descriptor.value;
    descriptor.value = function (...args) {
        console.log("Method:", propertyKey);
        console.log("Arguments:", args);
        const result = originalMethod.apply(this, args);
        console.log("Return Value:", result);
        return result;
    };
}
// Apply decorators to the User class
let User = class User {
    name;
    age;
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }
    getDetails() {
        return `${this.name} is ${this.age} years old.`;
    }
};
__decorate([
    log
], User.prototype, "getDetails", null);
User = __decorate([
    sealed
], User);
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
export {};
