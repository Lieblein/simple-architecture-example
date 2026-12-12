const fs = require('fs');
const path = require('path');

/**
 * Создаёт файловое хранилище сессий пользователей.
 *
 * Сессии хранятся по токену и переживают перезапуск сервера:
 * при старте данные загружаются из JSON-файла, при добавлении — записываются обратно.
 * Благодаря этому клиент, сохранивший токен между запусками, остаётся авторизованным.
 *
 * @param {object} options
 * @param {string} options.filePath Путь к JSON-файлу хранения сессий.
 * @returns {{
 *   addSession: (token: string, user: { email: string }) => void,
 *   getSession: (token: string) => { email: string } | null,
 * }}
 */
function createSessionStore({ filePath }) {
    /** @type {Map<string, { email: string }>} */
    const sessions = new Map();

    /**
     * Сохраняет текущее состояние хранилища в JSON-файл.
     *
     * @returns {void}
     */
    function persist() {
        try {
            const items = Array.from(
                sessions,
                ([token, user]) => ({ token, email: user.email }),
            );

            fs.mkdirSync(path.dirname(filePath), { recursive: true });
            fs.writeFileSync(filePath, `${JSON.stringify({ version: 1, sessions: items }, null, 2)}\n`);
        } catch (error) {
            console.warn(`[AUTH] Failed to persist sessions: ${error.message}`);
        }
    }

    /**
     * Загружает сессии из JSON-файла при инициализации хранилища.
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
            const items = parsed && typeof parsed === 'object' ? parsed.sessions : null;

            if (!Array.isArray(items)) {
                return;
            }

            items.forEach((item) => {
                if (!item || typeof item !== 'object' || typeof item.token !== 'string' || typeof item.email !== 'string') {
                    return;
                }

                sessions.set(item.token, { email: item.email });
            });
        } catch (error) {
            console.warn(`[AUTH] Failed to load sessions: ${error.message}`);
        }
    }

    /**
     * Добавляет сессию и сохраняет хранилище на диск.
     *
     * @param {string} token Токен доступа.
     * @param {{ email: string }} user Пользователь, которому принадлежит токен.
     * @returns {void}
     */
    function addSession(token, user) {
        sessions.set(token, user);
        persist();
    }

    /**
     * Возвращает пользователя по токену или `null`, если сессия неизвестна.
     *
     * @param {string} token Токен доступа.
     * @returns {{ email: string } | null}
     */
    function getSession(token) {
        return sessions.get(token) ?? null;
    }

    load();

    return {
        addSession,
        getSession,
    };
}

module.exports = {
    createSessionStore,
};
