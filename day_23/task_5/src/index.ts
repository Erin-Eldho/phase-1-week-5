export {};

interface User {
    id: string;
    name: string;
    email: string;
}

// TypedEventEmitter
class TypedEventEmitter<Events extends Record<string, unknown[]>> {
    private listeners: {
        [K in keyof Events]?: Array<(...args: Events[K]) => void>;
    } = {};

    on<K extends keyof Events>(event: K, listener: (...args: Events[K]) => void): this {
        const eventListeners = this.listeners[event] ?? [];
        eventListeners.push(listener);
        this.listeners[event] = eventListeners;
        return this;
    }

    // Emit with strongly typed event arguments
    emit<K extends keyof Events>(event: K, ...args: Events[K]): boolean {
        const eventListeners = this.listeners[event];
        if (!eventListeners || eventListeners.length === 0) {
            return false;
        }
        eventListeners.forEach(listener => {
            listener(...args);
        });
        return true;
    }
}

// Define UserEvents
type UserEvents = {
    userAdded: [User];
    userRemoved: [string];
    userUpdated: [string, Partial<User>];
};

const userEmitter = new TypedEventEmitter<UserEvents>();

userEmitter.on("userAdded", (user) => {
    console.log("User Added:", user.name);
});

userEmitter.on("userRemoved", (userId) => {
    console.log("User Removed:", userId);
});

userEmitter.on("userUpdated", (userId, updates) => {
    console.log("User Updated:", userId, updates);
});

// Emit accepting defined event with correct argument types
const newUser: User = {
    id: "U101",
    name: "Erin",
    email: "erin@example.com"
};
console.log("Emit userAdded:", userEmitter.emit("userAdded", newUser));
console.log("Emit userRemoved:", userEmitter.emit("userRemoved", "U101"));
console.log("Emit userUpdated:", userEmitter.emit("userUpdated", "U101", { name: "Erin Eldho" }));

// Emit an event without a registered listener
const emptyEmitter = new TypedEventEmitter<UserEvents>();
console.log("Emit without listener:", emptyEmitter.emit("userRemoved", "U103"));


// Compile-time type error catch for wrong argument types
function checkInvalidEvents(): void {
    // @ts-expect-error userAdded requires a User object
    userEmitter.emit("userAdded", "Erin");

    // @ts-expect-error userRemoved requires a string
    userEmitter.emit("userRemoved", 123);

    // @ts-expect-error userUpdated requires a string and Partial<User>
    userEmitter.emit("userUpdated", "U101", { name: 123 });
}
