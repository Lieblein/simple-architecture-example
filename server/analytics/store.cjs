const fs = require('fs');
const path = require('path');

/**
 * Сравнивает события для сортировки по времени действия.
 *
 * @param {object} a
 * @param {object} b
 * @returns {number}
 */
function compareEvents(a, b) {
    const byCreated = new Date(b.created) - new Date(a.created);

    if (byCreated !== 0) {
        return byCreated;
    }

    return new Date(b.receivedAt) - new Date(a.receivedAt);
}

/**
 * Приводит сохранённый e-mail к строке или `null`.
 *
 * @param {unknown} value
 * @returns {string|null}
 */
function normalizeStoredEmail(value) {
    return typeof value === 'string' && value ? value : null;
}

/**
 * Создаёт файловое хранилище событий аналитики.
 *
 * События группируются по пользователю (`userEmail`) и сохраняются в JSON-файл.
 * При старте данные загружаются из файла, при добавлении — записываются обратно.
 *
 * @param {object} options
 * @param {string} options.filePath Путь к JSON-файлу хранения.
 * @returns {{
 *   addEvents: (events: Array<object>) => void,
 *   getEvents: () => { total: number, items: Array<object> },
 * }}
 */
function createAnalyticsStore({ filePath }) {
    const eventsByUser = new Map();

    /**
     * Сохраняет текущее состояние хранилища в JSON-файл.
     *
     * @returns {void}
     */
    function persist() {
        try {
            const users = Array.from(
                eventsByUser,
                ([userEmail, events]) => ({ userEmail, events }),
            );

            fs.mkdirSync(path.dirname(filePath), { recursive: true });
            fs.writeFileSync(filePath, `${JSON.stringify({ version: 2, users }, null, 2)}\n`);
        } catch (error) {
            console.warn(`[ANALYTICS] Failed to persist events: ${error.message}`);
        }
    }

    /**
     * Загружает события из JSON-файла при инициализации хранилища.
     *
     * @returns {void}
     */
    function load() {
        try {
            if (!fs.existsSync(filePath)) {
                return;
            }

            const raw = fs.readFileSync(filePath, 'utf8');
            const parsed = JSON.parse(raw);
            const users = parsed && typeof parsed === 'object' ? parsed.users : null;

            if (Array.isArray(users)) {
                users.forEach((group) => {
                    if (!group || typeof group !== 'object' || !Array.isArray(group.events)) {
                        return;
                    }

                    eventsByUser.set(normalizeStoredEmail(group.userEmail), group.events);
                });
                return;
            }

            if (users && typeof users === 'object') {
                Object.entries(users).forEach(([email, events]) => {
                    if (!Array.isArray(events)) {
                        return;
                    }

                    eventsByUser.set(email, events);
                });
            }
        } catch (error) {
            console.warn(`[ANALYTICS] Failed to load events: ${error.message}`);
        }
    }

    /**
     * Добавляет нормализованные события и сохраняет хранилище на диск.
     * События группируются по их `userEmail`.
     *
     * @param {Array<object>} events Нормализованные события.
     * @returns {void}
     */
    function addEvents(events) {
        if (events.length === 0) {
            return;
        }

        events.forEach((event) => {
            if (!eventsByUser.has(event.userEmail)) {
                eventsByUser.set(event.userEmail, []);
            }

            eventsByUser.get(event.userEmail).push(event);
        });

        persist();
    }

    /**
     * Возвращает все события всех пользователей без фильтров.
     *
     * Сортировка: `created` по убыванию, затем `receivedAt` по убыванию.
     *
     * @returns {{ total: number, items: Array<object> }}
     */
    function getEvents() {
        const items = [];

        eventsByUser.forEach((events) => {
            items.push(...events);
        });

        items.sort(compareEvents);

        return {
            total: items.length,
            items,
        };
    }

    load();

    return {
        addEvents,
        getEvents,
    };
}

module.exports = {
    createAnalyticsStore,
};
