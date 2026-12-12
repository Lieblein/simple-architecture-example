import { clearFavoritesFromStorage as clearStorage } from '@libs/externalStorage';
import useUserStore from '@store/userStore';

export default function clearFavoritesFromStorage() {
    const email = useUserStore.getState().user?.email ?? null;
    clearStorage(email);
}