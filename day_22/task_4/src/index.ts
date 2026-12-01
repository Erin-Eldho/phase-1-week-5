// User interface
interface User {
    id: number;
    name: string;
    email: string;
    address: {
        city: string;
        country: string;
    };
    preferences: {
        theme: string;
        notifications: boolean;
    };
}


// 1. Implement Readonly<T> from scratch
type MyReadonly<T> = {
    readonly [K in keyof T]: T[K];
};
const readonlyUser: MyReadonly<User> = {
    id: 101,
    name: "Erin",
    email: "erin@example.com",
    address: {
        city: "Kozhikode",
        country: "India"
    },
    preferences: {
        theme: "dark",
        notifications: true
    }
};
console.log("Readonly User:", readonlyUser);

// readonlyUser.id = 102;


// 2. Implement Partial<T> from scratch
type MyPartial<T> = {
    [K in keyof T]?: T[K];
};
const partialUser: MyPartial<User> = {
    name: "Erin",
    email: "erin@example.com"
};
console.log("Partial User:", partialUser);


// 3. Implement DeepPartial<T> using recursion
type DeepPartial<T> = {
    [K in keyof T]?: T[K] extends object ? DeepPartial<T[K]> : T[K];
};

const deepPartialUser: DeepPartial<User> = {
    name: "Erin",
    address: {
        city: "Kozhikode"
    },
    preferences: {
        notifications: true
    }
};
console.log("Deep Partial User:", deepPartialUser);


// 4. Use keyof and typeof for a safe property accessor
const userDetails = {
    id: 101,
    name: "Erin",
    department: "Artificial Intelligence"
};

function getUserProperty<K extends keyof typeof userDetails>(key: K): 
(typeof userDetails)[K] {
    return userDetails[key];
}

console.log("User ID:", getUserProperty("id"));
console.log("User Name:", getUserProperty("name"));
console.log("User Department:", getUserProperty("department"));

// getUserProperty("age");
