import { type IAnalyticsEvent } from '@api/analytics';
import { isDateAfter } from '@libs/date';
import { type IAnalyticsUserGroup } from '../../types';
import orderBy from 'lodash/orderBy';

export default function groupEventsByUser(events: IAnalyticsEvent[]): IAnalyticsUserGroup[] {
    const groups = new Map<string | null, IAnalyticsUserGroup>();

    events.forEach((event) => {
        const key = event.userEmail;
        const group = groups.get(key);

        if (!group) {
            groups.set(
                key,
                {
                    userEmail: event.userEmail,
                    lastCreated: event.created,
                    events: [event],
                },
            );

            return;
        }

        group.events.push(event);

        if (isDateAfter(event.created, group.lastCreated)) {
            group.lastCreated = event.created;
        }
    });

    const groupsWithSortedEvents = Array.from(groups.values())
        .map((group) => ({
            ...group,
            events: orderBy(group.events, 'created', 'desc'),
        }));

    return orderBy(
        groupsWithSortedEvents,
        'lastCreated',
        'desc',
    );
}
