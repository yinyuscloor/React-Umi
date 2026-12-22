export default async function request<T>(
    url: string,
    options: RequestInit = {},
): Promise<T> {
    const response = await fetch(url, options);

    if (!response.ok) {
        throw new Error(`请求失败：${response.status} ${response.statusText}`);
    }

    return response.json() as Promise<T>;
}