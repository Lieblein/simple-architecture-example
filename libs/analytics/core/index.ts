export interface IAnalyticsEventPayload {
    type: string;
    name: string | null;
    properties: Record<string, unknown>;
    userEmail: string | null;
    created: string;
}

const ANALYTICS_EVENTS_URL = '/api/analytics/events';

export async function sendAnalyticsEvent(
    payload: IAnalyticsEventPayload,
) {
    try {
        const response = await fetch(
            ANALYTICS_EVENTS_URL,
            {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(payload),
                keepalive: true,
            },
        );

        if (!response.ok) {
            console.warn(`[ANALYTICS] Failed to send event: ${response.status}`);
        }
    } catch (error) {
        console.warn('[ANALYTICS] Failed to send event', error);
    }
}
