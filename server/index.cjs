const path = require('path');
const express = require('express');
const cors = require('cors');
const { createAnalyticsRouter } = require('./analytics/index.cjs');
const { createSessionStore } = require('./auth/store.cjs');

const app = express();
app.use(cors());
app.use(express.json());

const featureFlags = {
    showCardHaveMinimalismDesign: true,
};

const ADMIN_EMAIL = 'admin@gmail.com';

const sessions = createSessionStore({
    filePath: path.join(__dirname, 'data', 'sessions.json'),
});

app.get('/api/feature-flags', (req, res) => {
    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('Connection', 'keep-alive');
    res.flushHeaders();

    res.write(`data: ${JSON.stringify(featureFlags)}\n\n`);

    req.on('close', () => {
        res.end();
    });
});

const CACHE_TTL_MS = 5 * 60 * 1000;
const cache = {};
const favoritesByUser = new Map();

const TVMAZE_BASE_URL = 'https://api.tvmaze.com';
const TVMAZE_TIMEOUT_MS = 600;

const DEFAULT_PAGE = 100;
const DEFAULT_SIZE = 1;

const MOCK_DATA = require('./mock.json');

function getCachedOrFetch(url) {
    const now = Date.now();
    const cached = cache[url];

    if (cached && (now - cached.timestamp) < CACHE_TTL_MS) {
        return { data: cached.data, source: 'cache' };
    }

    const timeoutPromise = new Promise((_, reject) => {
        setTimeout(() => reject(new Error('TVmaze API timeout')), TVMAZE_TIMEOUT_MS);
    });

    return Promise.race([
        fetch(url).then((res) => {
            if (!res.ok) {
                throw new Error(`TVmaze API error: ${res.status}`);
            }
            return res.json();
        }),
        timeoutPromise,
    ])
        .then((data) => {
            cache[url] = { data, timestamp: now };
            return { data, source: 'tvmaze' };
        })
        .catch((error) => {
            console.warn(`[FALLBACK] ${error.message}, using mock data`);
            return { data: MOCK_DATA, source: 'mock' };
        });
}

function paginate(list, page, size) {
    const total = list.length;
    const totalPages = Math.ceil(total / size) || 1;
    const safePage = Math.min(page, Math.max(1, totalPages));
    const startIndex = (safePage - 1) * size;
    const items = list.slice(startIndex, startIndex + size);

    return {
        total,
        page: safePage,
        size,
        items,
    };
}

function getUserIdFromAuth(req) {
    const prefix = 'Bearer ';
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith(prefix)) {
        return null;
    }
    const token = authHeader.slice(prefix.length);
    const user = sessions.getSession(token);
    return user ? token : null;
}

app.use(
    '/api/analytics',
    createAnalyticsRouter({
        authorize: (req) => {
            const token = getUserIdFromAuth(req);

            if (!token) {
                return false;
            }

            const user = sessions.getSession(token);

            return user?.email?.trim().toLowerCase() === ADMIN_EMAIL;
        },
    }),
);

app.get('/api/search/show', async (req, res) => {
    const {
        q = '',
        genres = '',
        page = DEFAULT_PAGE,
        size = DEFAULT_SIZE,
    } = req.query;

    const pageNum = Math.max(1, parseInt(page, 10) || DEFAULT_PAGE);
    const sizeNum = Math.max(1, parseInt(size, 10) || DEFAULT_SIZE);
    const searchQuery = q.trim();
    const genreList = genres
        ? genres.split(',').map((g) => g.trim().toLowerCase()).filter(Boolean)
        : [];

    try {
        if (!searchQuery) {
            res.json({
                total: 0,
                page: pageNum,
                size: sizeNum,
                items: [],
                genres: [],
            });
            return;
        }

        const tvmazeUrl = `${TVMAZE_BASE_URL}/search/shows?q=${encodeURIComponent(searchQuery)}`;
        const { data: searchResults, source } = await getCachedOrFetch(tvmazeUrl);

        let shows = searchResults.map(({ show }) => show);

        if (genreList.length > 0) {
            shows = shows.filter(({ genres: showGenres }) =>
                genreList.some((genre) =>
                    showGenres.some((g) => g.toLowerCase().includes(genre))
                )
            );
        }

        const uniqueGenres = [...new Set(shows.flatMap(({ genres }) => genres))].sort();

        const result = paginate(shows, pageNum, sizeNum);
        result.genres = uniqueGenres;

        console.log(`[${source.toUpperCase()}] q="${searchQuery}" page=${result.page} size=${result.size} genres=[${genreList.join(',')}] -> ${result.items.length} shows (of ${result.total})`);

        res.json(result);
    } catch (error) {
        console.error('Search error:', error.message);
        res.status(500).json({ error: 'Failed to fetch shows' });
    }
});

app.get('/api/favorite', (req, res) => {
    const userId = getUserIdFromAuth(req);
    if (!userId) {
        return res.status(401).json({ error: 'Unauthorized' });
    }

    const userFavorites = favoritesByUser.get(userId) || new Map();
    res.json(Array.from(userFavorites.values()));
});

app.post('/api/favorite/:showId', (req, res) => {
    const userId = getUserIdFromAuth(req);
    if (!userId) {
        return res.status(401).json({ error: 'Unauthorized' });
    }

    const { showId } = req.params;
    const id = parseInt(showId, 10);
    const show = req.body;

    if (!favoritesByUser.has(userId)) {
        favoritesByUser.set(userId, new Map());
    }
    favoritesByUser.get(userId).set(id, show);

    res.json({ isFavorite: true, showId: id });
});

app.delete('/api/favorite/:showId', (req, res) => {
    const userId = getUserIdFromAuth(req);
    if (!userId) {
        return res.status(401).json({ error: 'Unauthorized' });
    }

    const { showId } = req.params;
    const id = parseInt(showId, 10);

    const userFavorites = favoritesByUser.get(userId);
    if (userFavorites) {
        userFavorites.delete(id);
    }

    res.json({ isFavorite: false, showId: id });
});

app.post('/api/login', (req, res) => {
    const { email } = req.body;

    if (!email) {
        return res.status(400).json({ error: 'Empty email' });
    }

    const access_token = `token_${Date.now()}_${Math.random().toString(36).slice(2)}`;
    sessions.addSession(access_token, { email });
    res.json({ access_token, user: { email } });
});

const PORT = 3001;
app.listen(PORT, () => {
    console.log(`Backend server running on http://localhost:${PORT}`);
});