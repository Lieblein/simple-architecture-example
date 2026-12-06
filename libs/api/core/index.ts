export type RequestMethod = 'GET' | 'POST' | 'DELETE' | 'PATCH' | 'PUT';

interface IRequestOptions {
    abortControllerSignal?: AbortSignal;
}

export async function sendRequest<Response>(
    method: RequestMethod,
    url: string,
    access_token: string | null,
    body?: object,
    options: IRequestOptions = {},
): Promise<Response> {
    const headers: Record<string, string> = {};

    if (body) {
        headers['Content-Type'] = 'application/json';
    }

    if (access_token) {
        headers['Authorization'] = `Bearer ${access_token}`;
    }

    const response = await fetch(
        url,
        {
            method,
            signal: options?.abortControllerSignal,
            headers: Object.keys(headers).length > 0 ? headers : undefined,
            body: body ? JSON.stringify(body) : undefined,
        },
    );

    if (!response.ok) {
        const message = await response.json();
        throw new Error(message);
    }

    return await response.json();
}