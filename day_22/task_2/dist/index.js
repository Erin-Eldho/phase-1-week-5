"use strict";
// 1. Partial - Update an existing user
const users = new Map();
users.set("101", {
    id: "101",
    name: "Erin",
    avatar: "erin.png",
    createdAt: "2026-11-30"
});
async function updateUser(id, changes) {
    const existingUser = users.get(id);
    if (!existingUser) {
        throw new Error("User not found");
    }
    const updatedUser = {
        ...existingUser,
        ...changes,
        id
    };
    users.set(id, updatedUser);
    return updatedUser;
}
// 2. Required - Enforce all fields
function createRequiredUser(data) {
    return data;
}
const completeUser = createRequiredUser({
    id: "102",
    name: "Erin",
    avatar: "erin.png",
    createdAt: "2026-11-30"
});
console.log("Required User:", completeUser);
const userPreviews = [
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
const newUser = {
    name: "Alex",
    avatar: "alex.png"
};
console.log("New User Input:", newUser);
const config = {
    apiUrl: "https://api.example.com",
    appName: "My Application",
    environment: "development"
};
console.log("Configuration:", config);
// Testing updateUser
async function testUpdateUser() {
    const updatedUser = await updateUser("101", {
        name: "Erin Eldho"
    });
    console.log("Updated User:", updatedUser);
}
testUpdateUser().catch(console.error);
