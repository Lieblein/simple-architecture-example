import { type IAnalyticsEvent } from '@api/analytics';
import { formatDateTime } from '@libs/date';

const EVENT_TYPE_TITLES: Record<IAnalyticsEvent['type'], string> = {
    page_view: 'Просмотр страницы',
    click: 'Клик',
    input: 'Ввод',
    login: 'Вход',
    logout: 'Выход',
    request: 'Запрос',
    feature_flags: 'Фича-флаги',
};

function formatValue(value: unknown): string {
    if (typeof value === 'string') {
        return value;
    }

    if (typeof value === 'number' || typeof value === 'boolean') {
        return String(value);
    }

    if (value === null) {
        return 'null';
    }

    try {
        return JSON.stringify(value);
    } catch {
        return String(value);
    }
}

function formatDetails(properties: Record<string, unknown>): string | null {
    const details = Object.entries(properties)
        .map(([key, value]) => `${key}: ${formatValue(value)}`)
        .join(' · ');

    return details || null;
}

interface IEventDescription {
    id: string;
    title: string;
    created: string;
    details: string | null;
}
export default function formatEvent(event: IAnalyticsEvent): IEventDescription {
    const { id, type, name, created, properties } = event;
    const typeTitle = EVENT_TYPE_TITLES[type] ?? type;
    const title = name ? `${typeTitle}: ${name}` : typeTitle;

    return {
        id,
        title,
        created: formatDateTime(created),
        details: formatDetails(properties),
    };
}
