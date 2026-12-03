import { getStorageKey } from './utils';

export default function clearFavoritesFromStorage(): void {
    localStorage.removeItem(getStorageKey());
}