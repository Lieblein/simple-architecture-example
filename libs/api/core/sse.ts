
export function subscribeOnServerEvent<T>(
    endpoint: string,
    { onPublish, onError }: { onPublish: (data: T) => void; onError?: (event: Event) => void; },
) {
    const source = new EventSource(endpoint);

    source.onmessage = (event: MessageEvent) => {
        try {
            const data = JSON.parse(event.data) as T;
            onPublish(data);
        } catch (e) {
            console.error('Failed to parse SSE message:', e);
        }
    };

    if (onError) {
        source.onerror = onError;
    } else {
        source.onerror = () => {
            console.error('SSE error');
        };
    }

    return {
        unsubscribe: () => {
            source.close();
        },
    };
}
