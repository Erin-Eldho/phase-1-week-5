"use strict";
// 1. noImplicitAny
function greet(name) {
    return `Hello, ${name}`;
}
console.log(greet("Erin"));
// 2. strictNullChecks
const users = ["Erin", "Alee", "Ashin"];
function findUser(name) {
    return users.find(user => user === name);
}
const user = findUser("Delna");
if (user !== undefined) {
    console.log(user.toUpperCase());
}
else {
    console.log("User not found");
}
const handleAnimal = (animal) => {
    console.log(animal.name);
};
const handleDog = (dog) => {
    dog.bark();
};
let animalHandler;
animalHandler = handleAnimal;
const dog = {
    name: "Richie",
    bark: () => console.log("Woof!")
};
animalHandler(dog);
// 4. noUncheckedIndexedAccess
const numbers = [];
const firstNumber = numbers[0];
if (firstNumber !== undefined) {
    console.log(firstNumber.toFixed(2));
}
else {
    console.log("Array is empty");
}
