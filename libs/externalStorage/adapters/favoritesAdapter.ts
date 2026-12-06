import { getItem, setItem, removeItem } from '../core';
import { type IShow } from '@api/show';

const STORAGE_KEY = 'favorite_shows';

function getFavoritesKey(email: string | null): string {
    return email ? `${STORAGE_KEY}_${email}` : STORAGE_KEY;
}

export function getFavoritesFromStorage(email: string | null): IShow[] | null {
    if (!email) return null;

    const json = getItem(getFavoritesKey(email));
    if (!json) return null;

    try {
        return JSON.parse(json) as IShow[];
    } catch {
        return null;
    }
}

export function saveFavoritesToStorage(
    favoriteShows: Map<number, IShow> | IShow[],
    email: string | null,
): void {
    if (!email) return;

    const favoriteShowArray = favoriteShows instanceof Map ? Array.from(favoriteShows.values()) : favoriteShows;
    const data = JSON.stringify(favoriteShowArray);
    setItem(getFavoritesKey(email), data);
}

export function clearFavoritesFromStorage(email: string | null): void {
    if (!email) return;
    removeItem(getFavoritesKey(email));
}