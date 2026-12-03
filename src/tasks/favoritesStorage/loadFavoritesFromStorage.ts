import { type IShow } from '@api/show';
import useUserStore from '@store/userStore';
import { getStorageKey } from './utils';

export default function loadFavoritesFromStorage(): IShow[] | null {
    const email = useUserStore.getState().user?.email;
    if (!email) return null;

    const json = localStorage.getItem(getStorageKey());
    if (!json) return null;

    try {
        const shows = JSON.parse(json) as IShow[];
        return shows;
    } catch {
        return null;
    }
}