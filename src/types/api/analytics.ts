export type AnalyticsEventType =
    | 'page_view'
    | 'click'
    | 'input'
    | 'login'
    | 'logout'
    | 'request'
    | 'feature_flags';

export interface IAnalyticsEvent {
    id: string;
    type: AnalyticsEventType;
    name: string | null;
    properties: Record<string, unknown>;
    userEmail: string | null;
    created: string;
}

export interface IAnalyticsEventsResponse {
    total: number;
    items: IAnalyticsEvent[];
}
