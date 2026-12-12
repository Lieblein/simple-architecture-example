/**
 * Поддерживаемые типы событий аналитики.
 *
 * @type {ReadonlyArray<string>}
 */
const EVENT_TYPES = Object.freeze([
    'page_view',
    'click',
    'input',
    'login',
    'logout',
    'request',
    'feature_flags',
]);

module.exports = {
    EVENT_TYPES,
};
