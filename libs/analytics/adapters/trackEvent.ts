import { sendAnalyticsEvent } from '../core';

export type AnalyticsEventType =
    | 'page_view'
    | 'click'
    | 'input'
    | 'login'
    | 'logout'
    | 'request'
    | 'feature_flags';

export interface IAnalyticsEvent {
    type: AnalyticsEventType;
    name?: string | null;
    properties?: Record<string, unknown>;
    created?: string;
}

export function trackEvent(
    event: IAnalyticsEvent,
    userEmail: string | null,
): Promise<void> {
    return sendAnalyticsEvent(
        {
            type: event.type,
            name: event.name ?? null,
            properties: event.properties ?? {},
            userEmail,
            created: event.created ?? new Date().toISOString(),
        },
    );
}
