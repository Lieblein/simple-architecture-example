import { type IShow } from '@api/show';
import useFavoritesStore from '@store/favoritesStore';
import useUserStore from '@store/userStore';
import addNotification from '@tasks/addNotification';
import sendRequest from '@tasks/sendRequest';

export default async function loadFavorites() {
    const access_token = useUserStore.getState().access_token;
    if (!access_token) {
        return [];
    }

    try {
        const favorites = await sendRequest<IShow[]>('GET', '/api/favorite');

        const favoriteShows = new Map(favorites.map((show) => [show.id, show]));
        useFavoritesStore.getState().setFavorites(favoriteShows);

        return favorites;
    } catch (error) {
        addNotification('Ошибка при загрузке избранного', 'error');
        return [];
    }
}