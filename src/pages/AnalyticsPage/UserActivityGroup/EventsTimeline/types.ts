import { type IAnalyticsEvent } from '@api/analytics';

export type TimelineEventTone = 'default' | 'success' | 'error';

export interface ITimelineEvent {
    id: string;
    title: string;
    created: string;
    details: string | null;
    tone: TimelineEventTone;
}

export interface IProps {
    className?: string;
    events: IAnalyticsEvent[];
}
