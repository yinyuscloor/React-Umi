interface RequestOptions {
    method?: string;
    headers?: Record<string, string>;
    body?: unknown;
}

export default async function request<T>(
    url: string,
    options: RequestOptions = {},
): Promise<T> {
    const headers = { ...options.headers };

    if (options.body !== undefined && !headers['Content-Type']) {
        headers['Content-Type'] = 'application/json; charset=utf-8';
    }

    const response = await fetch(url, {
        method: options.method,
        headers,
        body: options.body === undefined ? undefined : JSON.stringify(options.body),
    })

    if (!response.ok) {
        throw new Error(`请求失败：${response.status} ${response.statusText}`);
    }

    return response.json() as Promise<T>;
}