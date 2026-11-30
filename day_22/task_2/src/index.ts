interface User {
    id: string;
    name: string;
    avatar?: string;
    createdAt?: string;
}


// 1. Partial - Update an existing user
const users = new Map<string, User>();
users.set("101", {
    id: "101",
    name: "Erin",
    avatar: "erin.png",
    createdAt: "2026-11-30"
});

async function updateUser(id: string, changes: Partial<User>): 
Promise<User> {
    const existingUser = users.get(id);
    if (!existingUser) {
        throw new Error("User not found");
    }
    const updatedUser: User = {
        ...existingUser,
        ...changes,
        id
    };
    users.set(id, updatedUser);
    return updatedUser;
}


// 2. Required - Enforce all fields
function createRequiredUser(data: Required<User>): User {
    return data;
}
const completeUser = createRequiredUser({
    id: "102",
    name: "Erin",
    avatar: "erin.png",
    createdAt: "2026-11-30"
});

console.log("Required User:", completeUser);


// 3. Pick user preview
type UserPreview = Pick<User, "id" | "name" | "avatar">;
const userPreviews: UserPreview[] = [
    {
        id: "101",
        name: "Erin",
        avatar: "erin.png"
    },
    {
        id: "102",
        name: "John",
        avatar: "john.png"
    }
];
console.log("User Previews:", userPreviews);


// 4. Omit user input
type UserInput = Omit<User, "id" | "createdAt">;
const newUser: UserInput = {
    name: "Alex",
    avatar: "alex.png"
};
console.log("New User Input:", newUser);


// 5. Record configuration
type ConfigKey = "apiUrl" | "appName" | "environment";
const config: Record<ConfigKey, string> = {
    apiUrl: "https://api.example.com",
    appName: "My Application",
    environment: "development"
};
console.log("Configuration:", config);


// Testing updateUser
async function testUpdateUser(): Promise<void> {
    const updatedUser = await updateUser("101", {
        name: "Erin Eldho"
    });
    console.log("Updated User:", updatedUser);
}
testUpdateUser().catch(console.error);
