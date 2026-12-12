const dateTimeFormatter = new Intl.DateTimeFormat(
    'ru-RU',
    {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
    },
);

export function formatDateTime(value: string): string {
    const date = new Date(value);

    if (Number.isNaN(date.getTime())) {
        return '—';
    }

    return dateTimeFormatter.format(date);
}

export function isDateAfter(date: string, than: string): boolean {
    return new Date(date).getTime() > new Date(than).getTime();
}
