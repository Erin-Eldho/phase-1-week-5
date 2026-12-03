import { FictionalLibrary } from "./fictional_library.js";
const user = {
    name: "Erin",
    email: "erin@example.com",
    age: 23,
    role: "Developer"
};
console.log("Merged User:", user);
Array.prototype.sum = function () {
    return this.reduce((total, number) => total + number, 0);
};
const numbers = [10, 20, 30, 40];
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
FictionalLibrary.prototype.getVersion = function () {
    return "1.0.0";
};
const library = new FictionalLibrary();
console.log("Library Name:", library.getName());
console.log("Library Version:", library.getVersion());
