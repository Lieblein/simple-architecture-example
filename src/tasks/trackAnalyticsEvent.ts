import useUserStore from '@store/userStore';
import { type IAnalyticsEvent, trackEvent } from '@libs/analytics';

export default function trackAnalyticsEvent(event: IAnalyticsEvent) {
    const userEmail = useUserStore.getState().user?.email ?? null;

    trackEvent(event, userEmail);
}
