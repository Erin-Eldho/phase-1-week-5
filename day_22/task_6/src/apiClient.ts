// 1. Create fetchJSON utility
export async function fetchJSON<T>(url: string, options: RequestInit = {}): Promise<T> {
    const response = await fetch(url, options);
    if (!response.ok) {
        throw new Error(`HTTP Error: ${response.status}`);
    }
    return response.json() as Promise<T>;
}


// 2. Define API client interface
export interface ApiClientInterface {
    get<T>(path: string): Promise<T>;
    post<T, B>(path: string, body: B): Promise<T>;
    put<T, B>(path: string, body: B): Promise<T>;
    delete<T>(path: string): Promise<T>;
}


// 3. Define typed interceptor callbacks
export type RequestInterceptor = (url: string, options: RequestInit) => RequestInit | Promise<RequestInit>;
export type ResponseInterceptor = <T>(data: T) => T | Promise<T>;


// 4. Create ApiClient class
export class ApiClient implements ApiClientInterface {
    private requestInterceptors: RequestInterceptor[] = [];
    private responseInterceptors: ResponseInterceptor[] = [];
    constructor(private baseUrl: string) {}

    // Add request interceptor
    addRequestInterceptor(interceptor: RequestInterceptor): 
    void {
        this.requestInterceptors.push(interceptor);
    }

    // Add response interceptor
    addResponseInterceptor(interceptor: ResponseInterceptor): 
    void {
        this.responseInterceptors.push(interceptor);
    }

    // Request method
    private async request<T>( method: string, path: string, body?: unknown): Promise<T> {
        const url = `${this.baseUrl.replace(/\/$/, "")}/${path.replace(/^\//, "")}`;
        let options: RequestInit = {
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
        let data = await fetchJSON<T>(url, options);

        // Execute response interceptors
        for (const interceptor of this.responseInterceptors) {
            data = await interceptor(data);
        }
        return data;
    }

    // GET
    get<T>(path: string): Promise<T> {
        return this.request<T>("GET", path);
    }

    // POST
    post<T, B>(path: string, body: B): Promise<T> {
        return this.request<T>("POST", path, body);
    }

    // PUT
    put<T, B>(path: string, body: B): Promise<T> {
        return this.request<T>("PUT", path, body);
    }

    // DELETE
    delete<T>(path: string): Promise<T> {
        return this.request<T>("DELETE", path);
    }
}


// 5. Create MockApiClient
export class MockApiClient implements ApiClientInterface {
    private data = new Map<string, unknown>();

    // GET
    async get<T>(path: string): Promise<T> {
        if (!this.data.has(path)) {
            throw new Error(`Data not found: ${path}`);
        }
        return this.data.get(path) as T;
    }

    // POST
    async post<T, B>(path: string, body: B): Promise<T> {
        this.data.set(path, body);
        return body as unknown as T;
    }

    // PUT
    async put<T, B>(path: string, body: B): Promise<T> {
        if (!this.data.has(path)) {
            throw new Error(`Data not found: ${path}`);
        }
        this.data.set(path, body);
        return body as unknown as T;
    }

    // DELETE
    async delete<T>(path: string): Promise<T> {
        if (!this.data.has(path)) {
            throw new Error(`Data not found: ${path}`);
        }
        this.data.delete(path);
        return undefined as T;
    }
}
