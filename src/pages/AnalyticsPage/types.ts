import { type IAnalyticsEvent } from '@api/analytics';

export interface IAnalyticsUserGroup {
    userEmail: string | null;
    lastCreated: string;
    events: IAnalyticsEvent[];
}
