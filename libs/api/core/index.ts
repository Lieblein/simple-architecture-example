import { trackEvent } from '../../analytics';

export type RequestMethod = 'GET' | 'POST' | 'DELETE' | 'PATCH' | 'PUT';

interface IRequestOptions {
    abortControllerSignal?: AbortSignal;
    userEmail?: string | null;
}

export async function sendRequest<TResponse>(
    method: RequestMethod,
    url: string,
    access_token: string | null,
    body?: object,
    options: IRequestOptions = {},
): Promise<TResponse> {
    const headers: Record<string, string> = {};

    if (body) {
        headers['Content-Type'] = 'application/json';
    }

    if (access_token) {
        headers['Authorization'] = `Bearer ${access_token}`;
    }

    const userEmail = options.userEmail ?? null;

    try {
        const response = await fetch(
            url,
            {
                method,
                signal: options.abortControllerSignal,
                headers: Object.keys(headers).length > 0 ? headers : undefined,
                body: body ? JSON.stringify(body) : undefined,
            },
        );

        if (!response.ok) {
            const message = await response.json();
            throw new Error(message);
        }

        trackEvent(
            {
                type: 'request',
                name: url,
                properties: {
                    method,
                    url,
                    status: response.status,
                    ok: response.ok,
                },
            },
            userEmail,
        );

        return await response.json();
    } catch (error) {
        trackEvent(
            {
                type: 'request',
                name: url,
                properties: {
                    method,
                    url,
                    status: null,
                    ok: false,
                    aborted: error instanceof Error && error.name === 'AbortError',
                },
            },
            userEmail,
        );

        throw error;
    }
}
