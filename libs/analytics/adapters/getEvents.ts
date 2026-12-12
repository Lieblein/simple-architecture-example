import { sendRequest } from '@libs/api';
import { type IAnalyticsEventsResponse } from '@api/analytics';

const ANALYTICS_EVENTS_URL = '/api/analytics/events';

export async function getAnalyticsEvents(
    access_token: string | null,
    abortControllerSignal?: AbortSignal,
    userEmail: string | null = null,
): Promise<IAnalyticsEventsResponse> {
    return await sendRequest<IAnalyticsEventsResponse>(
        'GET',
        ANALYTICS_EVENTS_URL,
        access_token,
        undefined,
        { abortControllerSignal, userEmail },
    );
}
