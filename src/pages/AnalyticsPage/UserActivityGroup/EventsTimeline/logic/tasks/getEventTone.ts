import { type IAnalyticsEvent } from '@api/analytics';
import isEqual from 'lodash/isEqual';
import { type TimelineEventTone } from '../../types';

const ERROR_NAME_PATTERN = /error|fail|ошибк/i;

function isErrorEvent(event: IAnalyticsEvent): boolean {
    const { name, type, properties } = event;

    if (ERROR_NAME_PATTERN.test(type) || (name !== null && ERROR_NAME_PATTERN.test(name))) {
        return true;
    }

    if (Boolean(properties.error)) {
        return true;
    }

    if (typeof properties.status === 'number' && properties.status >= 400) {
        return true;
    }

    return properties.ok === false || properties.success === false;
}

function isSameAction(first: IAnalyticsEvent, second: IAnalyticsEvent): boolean {
    return first.type === second.type
        && first.name === second.name
        && isEqual(first.properties, second.properties);
}

export default function getEventTone(
    event: IAnalyticsEvent,
    previousEvent?: IAnalyticsEvent,
    nextEvent?: IAnalyticsEvent,
): TimelineEventTone {
    if (isErrorEvent(event)) {
        return 'error';
    }

    const isRepeated = (previousEvent !== undefined && isSameAction(event, previousEvent))
        || (nextEvent !== undefined && isSameAction(event, nextEvent));

    if (isRepeated) {
        return 'error';
    }

    if (event.type === 'login') {
        return 'success';
    }

    return 'default';
}
