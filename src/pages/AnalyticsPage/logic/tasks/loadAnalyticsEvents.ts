import { getAnalyticsEvents } from '@libs/analytics';
import useUserStore from '@store/userStore';

export default async function loadAnalyticsEvents() {
    const { access_token, user } = useUserStore.getState();
    const { items } = await getAnalyticsEvents(
        access_token,
        undefined,
        user?.email ?? null,
    );

    return items;
}
