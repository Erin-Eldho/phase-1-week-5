// 1. Define ApiResponse<T> using a discriminated union
type ApiResponse<T> =
    | { success: true; data: T }
    | { success: false; error: string; statusCode: number };


// 2. Handle API response using type narrowing
function handleResponse<T>(response: ApiResponse<T>): T {
    if (response.success === true) {
        console.log("API Success:", response.data);
        return response.data;
    } else {
        console.log("API Error:", response.error);
        throw new Error(`${response.error} (Status Code: ${response.statusCode})`);
    }
}


// Testing handleResponse with a successful response
const successResponse: ApiResponse<string> = {
    success: true,
    data: "Data fetched successfully"
};
console.log(handleResponse(successResponse));


// Testing handleResponse with an error response
const errorResponse: ApiResponse<string> = {
    success: false,
    error: "Something went wrong",
    statusCode: 404
};

// handleResponse(errorResponse);


// User interface for LoadingState
interface User {
    id: string;
    name: string;
    avatar?: string;
    createdAt?: string;
}


// 3. Define LoadingState<T> using a discriminated union
type LoadingState<T> =
    | "idle"
    | "loading"
    | { status: "success"; data: T }
    | { status: "error"; error: Error };


// 4. Return the correct HTML string for each loading state
function renderUsers(state: LoadingState<User[]>): string {
    if (state === "idle") {
        return "<p>Nothing to display yet.</p>";
    }
    if (state === "loading") {
        return "<p>Loading users...</p>";
    }
    if (state.status === "success") {
        const usersHTML = state.data.map(user => `<li>${user.name}</li>`).join("");
        return `<ul>${usersHTML}</ul>`;
    }
    if (state.status === "error") {
        return `<p>Error: ${state.error.message}</p>`;
    }
    return "";
}


// Testing all four loading states
const idleState: LoadingState<User[]> = "idle";
const loadingState: LoadingState<User[]> = "loading";
const successState: LoadingState<User[]> = {
    status: "success",
    data: [
        { id: "101", name: "Erin" },
        { id: "102", name: "John" }
    ]
};
const errorState: LoadingState<User[]> = {
    status: "error",
    error: new Error("Failed to load users")
};

console.log("Idle:", renderUsers(idleState));
console.log("Loading:", renderUsers(loadingState));
console.log("Success:", renderUsers(successState));
console.log("Error:", renderUsers(errorState));
