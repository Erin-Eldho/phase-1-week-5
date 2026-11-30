// 1. Generic identity function
function identity<T>(arg: T): T {
    return arg;
}
const stringValue = identity<string>("TypeScript");
const numberValue = identity<number>(100);
interface User {
    id: number;
    name: string;
}
const userValue = identity<User>({
    id: 1,
    name: "Erin"
});
console.log("Identity - String:", stringValue);
console.log("Identity - Number:", numberValue);
console.log("Identity - Custom Type:", userValue);


// 2. Generic first function
function first<T>(arr: T[]): T | undefined {
    return arr[0];
}
console.log("First String:", first(["Apple", "Orange", "Mango"]));
console.log("First Number:", first([10, 20, 30]));
console.log("First Empty Array:", first([]));


// 3. Generic fetchData function
async function fetchData<T>(url: string): Promise<T> {
    const response = await fetch(url);
    if (!response.ok) {
        throw new Error(`HTTP error: ${response.status}`);
    }
    const data: T = await response.json() as T;
    return data;
}


// 4. Generic getProperty function with keyof constraint
function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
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
class Queue<T> {
    private items: T[] = [];
    enqueue(item: T): void {
        this.items.push(item);
    }
    dequeue(): T | undefined {
        return this.items.shift();
    }
    peek(): T | undefined {
        return this.items[0];
    }
    isEmpty(): boolean {
        return this.items.length === 0;
    }
}

// Testing queue with numbers
const numberQueue = new Queue<number>();
numberQueue.enqueue(10);
numberQueue.enqueue(20);
numberQueue.enqueue(30);
console.log("Queue Peek:", numberQueue.peek());
console.log("Queue Dequeue:", numberQueue.dequeue());
console.log("Queue After Dequeue:", numberQueue.peek());
console.log("Queue Is Empty:", numberQueue.isEmpty());

// Testing queue with strings
const stringQueue = new Queue<string>();
stringQueue.enqueue("Apple");
stringQueue.enqueue("Banana");
console.log("String Queue Dequeue:", stringQueue.dequeue());
console.log("String Queue Is Empty:", stringQueue.isEmpty());
