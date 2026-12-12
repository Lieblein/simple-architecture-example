import { type IAnalyticsEvent } from '@api/analytics';

export interface ITimelineEvent {
    id: string;
    title: string;
    timeLabel: string;
    details: string | null;
}

export interface IProps {
    className?: string;
    events: IAnalyticsEvent[];
}
