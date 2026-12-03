import { type IShow } from '@api/show';
import useFavoritesStore from '@store/favoritesStore';
import useUserStore from '@store/userStore';
import addNotification from '@tasks/addNotification';
import sendRequest from '@tasks/sendRequest';
import { loadFavoritesFromStorage, saveFavoritesToStorage } from '@tasks/favoritesStorage';

export default async function loadFavorites() {
    const access_token = useUserStore.getState().access_token;
    if (!access_token) {
        return [];
    }

    const cachedFavorites = loadFavoritesFromStorage() ?? [];
    if (cachedFavorites.length > 0) {
        const cachedFavoriteMap = new Map(cachedFavorites.map((cachedFavorite) => [cachedFavorite.id, cachedFavorite]));
        useFavoritesStore.getState().setFavorites(cachedFavoriteMap);
    }

    try {
        const favorites = await sendRequest<IShow[]>('GET', '/api/favorite');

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