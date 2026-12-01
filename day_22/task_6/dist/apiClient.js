// 1. Create fetchJSON utility
export async function fetchJSON(url, options = {}) {
    const response = await fetch(url, options);
    if (!response.ok) {
        throw new Error(`HTTP Error: ${response.status}`);
    }
    return response.json();
}
// 4. Create ApiClient class
export class ApiClient {
    baseUrl;
    requestInterceptors = [];
    responseInterceptors = [];
    constructor(baseUrl) {
        this.baseUrl = baseUrl;
    }
    // Add request interceptor
    addRequestInterceptor(interceptor) {
        this.requestInterceptors.push(interceptor);
    }
    // Add response interceptor
    addResponseInterceptor(interceptor) {
        this.responseInterceptors.push(interceptor);
    }
    // Request method
    async request(method, path, body) {
        const url = `${this.baseUrl.replace(/\/$/, "")}/${path.replace(/^\//, "")}`;
        let options = {
            method,
            headers: {
                "Content-Type": "application/json"
            }
        };
        if (body !== undefined) {
            options.body = JSON.stringify(body);
        }
        // Execute request interceptors
        for (const interceptor of this.requestInterceptors) {
            options = await interceptor(url, options);
        }
        // Fetch response
        let data = await fetchJSON(url, options);
        // Execute response interceptors
        for (const interceptor of this.responseInterceptors) {
            data = await interceptor(data);
        }
        return data;
    }
    // GET
    get(path) {
        return this.request("GET", path);
    }
    // POST
    post(path, body) {
        return this.request("POST", path, body);
    }
    // PUT
    put(path, body) {
        return this.request("PUT", path, body);
    }
    // DELETE
    delete(path) {
        return this.request("DELETE", path);
    }
}
// 5. Create MockApiClient
export class MockApiClient {
    data = new Map();
    // GET
    async get(path) {
        if (!this.data.has(path)) {
            throw new Error(`Data not found: ${path}`);
        }
        return this.data.get(path);
    }
    // POST
    async post(path, body) {
        this.data.set(path, body);
        return body;
    }
    // PUT
    async put(path, body) {
        if (!this.data.has(path)) {
            throw new Error(`Data not found: ${path}`);
        }
        this.data.set(path, body);
        return body;
    }
    // DELETE
    async delete(path) {
        if (!this.data.has(path)) {
            throw new Error(`Data not found: ${path}`);
        }
        this.data.delete(path);
        return undefined;
    }
}
