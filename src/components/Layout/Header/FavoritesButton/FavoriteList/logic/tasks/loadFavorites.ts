import useFavoritesStore from '@store/favoritesStore';
import useUserStore from '@store/userStore';
import addNotification from '@tasks/addNotification';
import { getFavorites } from '@libs/api';
import { loadFavoritesFromStorage, saveFavoritesToStorage } from '@tasks/favoritesStorage';

export default async function loadFavorites() {
    const { access_token, user } = useUserStore.getState();

    const cachedFavorites = loadFavoritesFromStorage() ?? [];
    if (cachedFavorites.length > 0) {
        const cachedFavoriteMap = new Map(cachedFavorites.map((cachedFavorite) => [cachedFavorite.id, cachedFavorite]));
        useFavoritesStore.getState().setFavorites(cachedFavoriteMap);
    }

    try {
        const favorites = await getFavorites(access_token, user?.email ?? null);

        const favoriteShows = new Map(favorites.map((show) => [show.id, show]));
        useFavoritesStore.getState().setFavorites(favoriteShows);
        saveFavoritesToStorage(favorites);

        return favorites;
    } catch (error) {
        if (cachedFavorites.length === 0) {
            addNotification('Ошибка при загрузке избранного', 'error');
        }

        return cachedFavorites;
    }
}