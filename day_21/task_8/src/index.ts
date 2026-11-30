// 1. noImplicitAny
function greet(name: string): string {
    return `Hello, ${name}`;
}
console.log(greet("Erin"));


// 2. strictNullChecks
const users: string[] = ["Erin", "Alee", "Ashin"];
function findUser(name: string): string | undefined {
    return users.find(user => user === name);
}
const user = findUser("Delna");
if (user !== undefined) {
    console.log(user.toUpperCase());
} else {
    console.log("User not found");
}


// 3. strictFunctionTypes
interface Animal {
    name: string;
}
interface Dog extends Animal {
    bark(): void;
}
const handleAnimal = (animal: Animal): void => {
    console.log(animal.name);
};
const handleDog = (dog: Dog): void => {
    dog.bark();
};
let animalHandler: (animal: Animal) => void;
animalHandler = handleAnimal;
const dog: Dog = {
    name: "Richie",
    bark: () => console.log("Woof!")
};
animalHandler(dog);


// 4. noUncheckedIndexedAccess
const numbers: number[] = [];
const firstNumber = numbers[0];
if (firstNumber !== undefined) {
    console.log(firstNumber.toFixed(2));
} else {
    console.log("Array is empty");
}
