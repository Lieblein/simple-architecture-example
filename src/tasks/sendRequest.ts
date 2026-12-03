import useUserStore from '@store/userStore';

type RequestMethod = 'GET' | 'POST' | 'DELETE' | 'PATCH' | 'PUT';

export default async function sendRequest<Response>(
    method: RequestMethod,
    url: string,
    body?: object,
    options: { abortControllerSignal?: AbortSignal;  } = {},
): Promise<Response> {
    const access_token = useUserStore.getState().access_token;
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