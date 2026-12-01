"use strict";
const readonlyUser = {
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
const partialUser = {
    name: "Erin",
    email: "erin@example.com"
};
console.log("Partial User:", partialUser);
const deepPartialUser = {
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
function getUserProperty(key) {
    return userDetails[key];
}
console.log("User ID:", getUserProperty("id"));
console.log("User Name:", getUserProperty("name"));
console.log("User Department:", getUserProperty("department"));
// getUserProperty("age");
