import useUserStore from '@store/userStore';
import { getStorageKey } from './utils';
import { IShow } from '@api/show';

export default function saveFavoritesToStorage(favoriteShows: Map<number, IShow> | IShow[]): void {
    const email = useUserStore.getState().user?.email;
    if (!email) return;

    const favoriteShowArray = favoriteShows instanceof Map ? Array.from(favoriteShows.values()) : favoriteShows;
    const data = JSON.stringify(favoriteShowArray);
    localStorage.setItem(getStorageKey(), data);
}