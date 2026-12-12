import { useMemo } from 'react';
import { type IProps } from '../types';
import formatEvent from './tasks/formatEvent';

export default function usePresenter(props: Readonly<IProps>) {
    const { events } = props;

    const timelineEvents = useMemo(
        () => events.map(formatEvent),
        [events],
    );

    return { timelineEvents };
}
