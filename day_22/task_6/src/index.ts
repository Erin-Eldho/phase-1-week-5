import { ApiClient, MockApiClient } from "./apiClient.js";

// Define User type
interface User {
    id: number;
    name: string;
    email: string;
}

// Define request body type
interface CreateUser {
    id: number;
    name: string;
    email: string;
}


// Create API client
const apiClient = new ApiClient("https://example.com/api");

// Request interceptor
apiClient.addRequestInterceptor((url, options) => {
    const headers = new Headers(options.headers);
    headers.set("Authorization", "Bearer mock-token");
    return {
        ...options,
        headers
    };
});

// Response interceptor
apiClient.addResponseInterceptor(<T>(data: T): T => {
    console.log("Response received:", data);
    return data;
});

// Create mock API client
const mockClient = new MockApiClient();
async function testMockApiClient(): Promise<void> {

    // POST
    const newUser: CreateUser = {
        id: 1,
        name: "Erin",
        email: "erin@example.com"
    };
    const createdUser = await mockClient.post<User, CreateUser>("/users", newUser);
    console.log("POST:", createdUser);

    // GET
    const fetchedUser = await mockClient.get<User>("/users");
    console.log("GET:", fetchedUser);

    // PUT
    const updatedUser: CreateUser = {
        id: 1,
        name: "Erin Eldho",
        email: "erin@example.com"
    };
    const result = await mockClient.put<User, CreateUser>("/users", updatedUser);
    console.log("PUT:", result);

    // DELETE
    await mockClient.delete<void>("/users");
    console.log("DELETE: User removed");
}

testMockApiClient();
