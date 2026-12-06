import { type IShow } from '@api/show';
import { saveFavoritesToStorage as saveToStorage } from '@libs/externalStorage';
import useUserStore from '@store/userStore';

export default function saveFavoritesToStorage(favoriteShows: Map<number, IShow> | IShow[]): void {
    const email = useUserStore.getState().user?.email ?? null;
    saveToStorage(favoriteShows, email);
}