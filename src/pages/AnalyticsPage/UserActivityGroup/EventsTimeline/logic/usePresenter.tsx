import { useMemo } from 'react';
import { type IProps } from '../types';
import formatTimelineEvents from './tasks/formatTimelineEvents';

export default function usePresenter(props: Readonly<IProps>) {
    const { events } = props;

    const timelineEvents = useMemo(
        () => formatTimelineEvents(events),
        [events],
    );

    return { timelineEvents };
}
