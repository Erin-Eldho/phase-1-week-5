export async function fetchJSON(url: string): Promise<unknown> {
    const response = await globalThis.fetch(url);
    if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
    }
    const data: unknown = await response.json();
    return data;
}
