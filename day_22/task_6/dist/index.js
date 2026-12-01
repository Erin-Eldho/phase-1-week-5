import { ApiClient, MockApiClient } from "./apiClient.js";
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
apiClient.addResponseInterceptor((data) => {
    console.log("Response received:", data);
    return data;
});
// Create mock API client
const mockClient = new MockApiClient();
async function testMockApiClient() {
    // POST
    const newUser = {
        id: 1,
        name: "Erin",
        email: "erin@example.com"
    };
    const createdUser = await mockClient.post("/users", newUser);
    console.log("POST:", createdUser);
    // GET
    const fetchedUser = await mockClient.get("/users");
    console.log("GET:", fetchedUser);
    // PUT
    const updatedUser = {
        id: 1,
        name: "Erin Eldho",
        email: "erin@example.com"
    };
    const result = await mockClient.put("/users", updatedUser);
    console.log("PUT:", result);
    // DELETE
    await mockClient.delete("/users");
    console.log("DELETE: User removed");
}
testMockApiClient();
