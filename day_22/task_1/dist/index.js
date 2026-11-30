"use strict";
// 1. Generic identity function
function identity(arg) {
    return arg;
}
const stringValue = identity("TypeScript");
const numberValue = identity(100);
const userValue = identity({
    id: 1,
    name: "Erin"
});
console.log("Identity - String:", stringValue);
console.log("Identity - Number:", numberValue);
console.log("Identity - Custom Type:", userValue);
// 2. Generic first function
function first(arr) {
    return arr[0];
}
console.log("First String:", first(["Apple", "Orange", "Mango"]));
console.log("First Number:", first([10, 20, 30]));
console.log("First Empty Array:", first([]));
// 3. Generic fetchData function
async function fetchData(url) {
    const response = await fetch(url);
    if (!response.ok) {
        throw new Error(`HTTP error: ${response.status}`);
    }
    const data = await response.json();
    return data;
}
// 4. Generic getProperty function with keyof constraint
function getProperty(obj, key) {
    return obj[key];
}
const employee = {
    id: 5056,
    name: "Erin",
    department: "Development"
};
console.log("Employee Name:", getProperty(employee, "name"));
console.log("Employee ID:", getProperty(employee, "id"));
console.log("Employee Department:", getProperty(employee, "department"));
// 5. Generic queue class
class Queue {
    items = [];
    enqueue(item) {
        this.items.push(item);
    }
    dequeue() {
        return this.items.shift();
    }
    peek() {
        return this.items[0];
    }
    isEmpty() {
        return this.items.length === 0;
    }
}
// Testing queue with numbers
const numberQueue = new Queue();
numberQueue.enqueue(10);
numberQueue.enqueue(20);
numberQueue.enqueue(30);
console.log("Queue Peek:", numberQueue.peek());
console.log("Queue Dequeue:", numberQueue.dequeue());
console.log("Queue After Dequeue:", numberQueue.peek());
console.log("Queue Is Empty:", numberQueue.isEmpty());
// Testing queue with strings
const stringQueue = new Queue();
stringQueue.enqueue("Apple");
stringQueue.enqueue("Banana");
console.log("String Queue Dequeue:", stringQueue.dequeue());
console.log("String Queue Is Empty:", stringQueue.isEmpty());
