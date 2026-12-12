import { type IAnalyticsEvent } from '@api/analytics';
import { type ITimelineEvent } from '../../types';
import formatEvent from './formatEvent';
import getEventTone from './getEventTone';

export default function formatTimelineEvents(events: IAnalyticsEvent[]): ITimelineEvent[] {
    return events.map((event, index) => ({
        ...formatEvent(event),
        tone: getEventTone(
            event,
            events[index - 1],
            events[index + 1],
        ),
    }));
}
