import useFavoritesStore from '@store/favoritesStore';
import useUserStore from '@store/userStore';

export default async function logout() {
    useUserStore.getState().reset();
    useFavoritesStore.getState().resetFavorites();
}