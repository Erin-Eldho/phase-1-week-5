const isArrayResult = true;
const isNotArrayResult = false;
const flattenedString = "Hello";
const flattenedNumber = 100;
const awaitedString = "Hello";
const awaitedNumber = 100;
// 9. Test Parameters
function createUser(name, age) {
    return `${name} is ${age} years old`;
}
const userParams = ["Erin", 21];
const userReturn = "Erin is 21 years old";
console.log("IsArray:", isArrayResult, isNotArrayResult);
console.log("Flatten:", flattenedString, flattenedNumber);
console.log("Awaited:", awaitedString, awaitedNumber);
console.log("Parameters:", userParams);
console.log("ReturnType:", userReturn);
export {};
