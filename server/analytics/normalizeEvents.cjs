const { randomUUID } = require('crypto');
const { EVENT_TYPES } = require('./constants.cjs');

/**
 * Ошибка валидации события аналитики.
 */
class AnalyticsValidationError extends Error {}

/**
 * Проверяет, что значение является обычным объектом.
 *
 * @param {unknown} value
 * @returns {boolean}
 */
function isPlainObject(value) {
    return typeof value === 'object' && value !== null && !Array.isArray(value);
}

/**
 * Валидирует и нормализует название события.
 *
 * @param {unknown} value
 * @returns {string|null}
 * @throws {AnalyticsValidationError}
 */
function normalizeName(value) {
    if (value === undefined || value === null) {
        return null;
    }

    if (typeof value !== 'string') {
        throw new AnalyticsValidationError('Event "name" must be a string');
    }

    return value.trim().slice(0, 200) || null;
}

/**
 * Приводит e-mail события к нижнему регистру.
 * Пустое значение или не строка означают анонимное событие.
 *
 * @param {unknown} value
 * @returns {string|null}
 */
function normalizeUserEmail(value) {
    if (typeof value !== 'string') {
        return null;
    }

    const email = value.trim().toLowerCase();

    return email || null;
}

/**
 * Валидирует данные события.
 *
 * @param {unknown} value
 * @returns {object}
 * @throws {AnalyticsValidationError}
 */
function normalizeProperties(value) {
    if (value === undefined || value === null) {
        return {};
    }

    if (!isPlainObject(value)) {
        throw new AnalyticsValidationError('Event "properties" must be an object');
    }

    return value;
}

/**
 * Приводит дату и время действия к ISO-строке.
 * Если значение не передано, используется текущее время сервера.
 *
 * @param {unknown} value
 * @returns {string}
 * @throws {AnalyticsValidationError}
 */
function normalizeCreated(value) {
    if (value === undefined || value === null) {
        return new Date().toISOString();
    }

    if (typeof value !== 'string' && typeof value !== 'number') {
        throw new AnalyticsValidationError('Event "created" must be a date string, timestamp or number');
    }

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) {
        throw new AnalyticsValidationError('Event "created" is not a valid date');
    }

    return date.toISOString();
}

/**
 * Достаёт массив событий из тела запроса.
 *
 * Поддерживает одно событие или массив событий.
 *
 * @param {unknown} payload
 * @returns {Array<unknown>}
 * @throws {AnalyticsValidationError}
 */
function extractRawEvents(payload) {
    if (Array.isArray(payload)) {
        return payload;
    }

    if (isPlainObject(payload)) {
        return [payload];
    }

    throw new AnalyticsValidationError('Request body must be an event object or an array of events');
}

/**
 * Валидирует одно событие и добавляет служебные поля.
 *
 * @param {unknown} input
 * @param {{ receivedAt: string }} context
 * @returns {object}
 * @throws {AnalyticsValidationError}
 */
function normalizeEvent(input, { receivedAt }) {
    if (!isPlainObject(input)) {
        throw new AnalyticsValidationError('Event must be an object');
    }

    if (!EVENT_TYPES.includes(input.type)) {
        throw new AnalyticsValidationError(
            `Event "type" must be one of: ${EVENT_TYPES.join(', ')}`,
        );
    }

    const userEmail = normalizeUserEmail(input.userEmail);
    const isAnonymous = userEmail === null;

    return {
        id: randomUUID(),
        type: input.type,
        name: normalizeName(input.name),
        properties: normalizeProperties(input.properties),
        userEmail,
        isAnonymous,
        created: normalizeCreated(input.created),
        receivedAt,
    };
}

/**
 * Валидирует и нормализует тело запроса аналитики.
 *
 * Принимает одно событие или массив событий.
 * Добавляет `id`, `userEmail`, `isAnonymous`, `created` и `receivedAt`.
 *
 * @param {unknown} payload Тело запроса.
 * @param {{ receivedAt: string }} context Время получения события сервером.
 * @returns {Array<object>} Нормализованные события.
 * @throws {AnalyticsValidationError} Если тело запроса или хотя бы одно событие некорректны.
 */
function normalizeEvents(payload, context) {
    const rawEvents = extractRawEvents(payload);

    if (rawEvents.length === 0) {
        throw new AnalyticsValidationError('At least one event is required');
    }

    return rawEvents.map((event, index) => {
        try {
            return normalizeEvent(event, context);
        } catch (error) {
            if (error instanceof AnalyticsValidationError) {
                error.message = `Event #${index}: ${error.message}`;
            }
            throw error;
        }
    });
}

module.exports = {
    AnalyticsValidationError,
    normalizeEvents,
};
