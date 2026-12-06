import { type IShow } from '@api/show';
import { getFavoritesFromStorage } from '@libs/externalStorage';
import useUserStore from '@store/userStore';

export default function loadFavoritesFromStorage(): IShow[] | null {
    const email = useUserStore.getState().user?.email ?? null;
    return getFavoritesFromStorage(email);
}