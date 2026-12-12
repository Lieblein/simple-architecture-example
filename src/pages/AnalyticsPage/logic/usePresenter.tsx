import { useEffect, useMemo, useState } from 'react';
import addNotification from '@tasks/addNotification';
import groupEventsByUser from './tasks/groupEventsByUser';
import loadAnalyticsEvents from './tasks/loadAnalyticsEvents';
import { type IAnalyticsEvent } from '@api/analytics';

export default function usePresenter() {
    const [events, setEvents] = useState<IAnalyticsEvent[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const load = async () => {
            try {
                setIsLoading(true);
                const events = await loadAnalyticsEvents();
                setEvents(events);
            } catch {
                addNotification('Не удалось загрузить статистику', 'error');
            } finally {
                setIsLoading(false);
            }
        };

        load();
    }, []);

    const groups = useMemo(
        () => groupEventsByUser(events),
        [events],
    );

    return {
        groups,
        isLoading,
    };
}
