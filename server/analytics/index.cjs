const path = require('path');
const express = require('express');
const { normalizeEvents, AnalyticsValidationError } = require('./normalizeEvents.cjs');
const { createAnalyticsStore } = require('./store.cjs');

const DEFAULT_STORAGE_PATH = path.join(__dirname, '..', 'data', 'analytics.json');
const EVENTS_RESPONSE_DELAY_MS = 300;

/**
 * Поддерживаемые типы событий аналитики.
 *
 * @typedef {'page_view'|'click'|'input'|'login'|'logout'|'request'|'feature_flags'} AnalyticsEventType
 */

/**
 * Событие, которое принимает API.
 *
 * @typedef {object} AnalyticsEventInput
 * @property {AnalyticsEventType} type Тип события. Обязательное поле.
 * @property {string} [name] Название действия или объекта. Обрезается до 200 символов.
 * @property {object} [properties] Произвольные данные события.
 * @property {string|null} [userEmail] E-mail пользователя, к которому относится событие. Если не передан — событие анонимное.
 * @property {string|number} [created] Дата и время действия в ISO-формате или timestamp (мс). По умолчанию — время получения сервером.
 */

/**
 * Сохранённое событие аналитики.
 *
 * @typedef {object} AnalyticsEvent
 * @property {string} id Уникальный идентификатор события.
 * @property {AnalyticsEventType} type Тип события.
 * @property {string|null} name Название действия или объекта.
 * @property {object} properties Данные события.
 * @property {string|null} userEmail E-mail пользователя в нижнем регистре или `null` для анонимных событий.
 * @property {string} created Дата и время действия в ISO-формате.
 */

/**
 * Создаёт Express-роутер аналитики.
 *
 * Пользователь определяется по полю `userEmail` в самом событии.
 * Если `userEmail` не передан или пустой — событие записывается как анонимное (`userEmail: null`).
 * Токен авторизации для отправки статистики не требуется.
 *
 * Поддерживаемые типы: `page_view`, `click`, `input`, `login`, `logout`, `request`, `feature_flags`.
 * Роутер монтируется по пути `/api/analytics`.
 *
 * @param {object} [options]
 * @param {string} [options.storagePath] Путь к JSON-файлу для хранения событий.
 * @param {(req: import('express').Request) => boolean} [options.authorize] Проверка доступа к чтению событий.
 * @returns {import('express').Router}
 */
function createAnalyticsRouter({ storagePath, authorize } = {}) {
    const router = express.Router();
    const store = createAnalyticsStore({ filePath: storagePath || DEFAULT_STORAGE_PATH });

    /**
     * POST /api/analytics/events
     *
     * Записывает одно или несколько событий.
     *
     * Тело запроса — один из вариантов:
     * - одно событие: `{ "type": "click", "name": "card", "userEmail": "user@example.com" }`;
     * - массив событий: `[{ ... }, { ... }]`.
     *
     * Правила:
     * - требуется хотя бы одно событие;
     * - поле `type` обязательно;
     * - `userEmail` определяет пользователя, без него событие анонимное;
     * - если `created` не передан, используется текущее время сервера.
     *
     * Ответы:
     * - `202` — `{ accepted: number }`;
     * - `400` — `{ error: string }` при некорректном теле запроса;
     * - `500` — `{ error: string }` при непредвиденной ошибке.
     */
    router.post('/events', (req, res) => {
        let events;

        try {
            events = normalizeEvents(req.body);
        } catch (error) {
            if (error instanceof AnalyticsValidationError) {
                return res.status(400).json({ error: error.message });
            }

            return res.status(500).json({ error: 'Failed to process analytics event' });
        }

        store.addEvents(events);

        return res.status(202).json({ accepted: events.length });
    });

    /**
     * GET /api/analytics/events
     *
     * Возвращает все записанные события всех пользователей без фильтров.
     * Сортировка: по `created` по убыванию.
     *
     * Ответ `200`:
     * `{ total: number, items: AnalyticsEvent[] }`.
     *
     * Ответ отправляется с искусственной задержкой `EVENTS_RESPONSE_DELAY_MS`.
     */
    router.get('/events', (req, res) => {
        if (authorize && !authorize(req)) {
            return res.status(403).json({ error: 'Forbidden' });
        }

        setTimeout(() => {
            res.json(store.getEvents());
        }, EVENTS_RESPONSE_DELAY_MS);
    });

    return router;
}

module.exports = {
    createAnalyticsRouter,
};
