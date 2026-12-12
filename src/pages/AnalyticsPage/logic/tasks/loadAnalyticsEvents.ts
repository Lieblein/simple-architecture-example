import { getAnalyticsEvents } from '@libs/analytics';
import useUserStore from '@store/userStore';
import { type IAnalyticsEvent } from '@api/analytics';

const IGNORED_EVENT_KEYS = new Set([
    'page_view:/analytics',
    'click:analytics_button',
]);

function isIgnoredEvent(event: IAnalyticsEvent): boolean {
    return IGNORED_EVENT_KEYS.has(`${event.type}:${event.name}`);
}

export default async function loadAnalyticsEvents() {
    const { access_token, user } = useUserStore.getState();
    const { items } = await getAnalyticsEvents(
        access_token,
        undefined,
        user?.email ?? null,
    );

    return items.filter((event) => !isIgnoredEvent(event));
}
