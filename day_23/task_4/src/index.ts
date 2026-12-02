export {};

import { FictionalLibrary } from "./fictional_library.js";

// 1. Interface Merging
interface User {
    name: string;
    email: string;
}

interface User {
    age: number;
    role: string;
}

const user: User = {
    name: "Erin",
    email: "erin@example.com",
    age: 23,
    role: "Developer"
};

console.log("Merged User:", user);


// 2. Array Augmentation
declare global {
    interface Array<T> {
        sum(this: number[]): number;
    }

    // 3. Window Interface Augmentation
    interface Window {
        appState: {
            user: string;
            isLoggedIn: boolean;
        };
    }
}

Array.prototype.sum = function (this: number[]): number {
    return this.reduce((total, number) => total + number, 0);
};

const numbers: number[] = [10, 20, 30, 40];
console.log("Array Sum:", numbers.sum());


// 3. Window Interface Augmentation
// Create a mock window object for node.js testing
Object.defineProperty(globalThis, "window", {
    value: {
        appState: {
            user: "Erin",
            isLoggedIn: true
        }
    },
    writable: true,
    configurable: true
});

console.log("Application State:", window.appState);
console.log("Logged-in User:", window.appState.user);
console.log("Login Status:", window.appState.isLoggedIn);


// 4. Module Augmentation
FictionalLibrary.prototype.getVersion = function (): string {
    return "1.0.0";
};

const library = new FictionalLibrary();
console.log("Library Name:", library.getName());
console.log("Library Version:", library.getVersion());
