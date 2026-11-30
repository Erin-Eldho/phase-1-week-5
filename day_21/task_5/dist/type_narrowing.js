"use strict";
// 1: Type Narrowing
function processInput(value) {
    if (value === null) {
        console.log("Value is null");
    }
    else if (value === undefined) {
        console.log("Value is undefined");
    }
    else if (typeof value === "string") {
        console.log("String:", value.toUpperCase());
    }
    else if (typeof value === "number") {
        console.log("Number:", value.toFixed(2));
    }
    else if (typeof value === "boolean") {
        console.log("Boolean:", value ? "True" : "False");
    }
}
// 2: Custom Type Guard
function isUser(value) {
    return (typeof value === "object" &&
        value !== null &&
        "id" in value &&
        typeof value.id === "number" &&
        "name" in value &&
        typeof value.name === "string" &&
        "email" in value &&
        typeof value.email === "string");
}
function getArea(shape) {
    switch (shape.kind) {
        case "circle":
            return Math.PI * shape.radius ** 2;
        case "rect":
            return shape.w * shape.h;
        case "triangle":
            return 0.5 * shape.base * shape.height;
        default: {
            const exhaustiveCheck = shape;
            return exhaustiveCheck;
        }
    }
}
// Tests
processInput("TypeScript");
processInput(25);
processInput(true);
processInput(null);
processInput(undefined);
const apiResponse = {
    id: 1,
    name: "Erin",
    email: "erin@example.com"
};
if (isUser(apiResponse)) {
    console.log("Valid user:", apiResponse.name);
}
else {
    console.log("Invalid user response");
}
const circle = { kind: "circle", radius: 5 };
const rectangle = { kind: "rect", w: 10, h: 5 };
const triangle = { kind: "triangle", base: 10, height: 5 };
console.log("Circle area:", getArea(circle));
console.log("Rectangle area:", getArea(rectangle));
console.log("Triangle area:", getArea(triangle));
