import { type IShow } from '@api/show';
import useFavoritesStore from '@store/favoritesStore';
import useUserStore from '@store/userStore';
import addNotification from '@tasks/addNotification';
import sendRequest from '@tasks/sendRequest';
import { saveFavoritesToStorage } from '@tasks/favoritesStorage';

export default async function toggleFavorite(show: IShow, newIsFavorite: boolean) {
    const access_token = useUserStore.getState().access_token;
    if (!access_token) {
        addNotification('Войдите, чтобы добавлять в избранное', 'error');
        return;
    }

    try {
        const method = newIsFavorite ? 'POST' : 'DELETE';
        await sendRequest(
            method,
            `/api/favorite/${show.id}`,
            newIsFavorite ? show : undefined,
        );

        addNotification(
            newIsFavorite
                ? 'Добавлено в избранное'
                : 'Удалено из избранного',
            'success'
        );

        if (newIsFavorite) {
            useFavoritesStore.getState().addToFavorites(show);
        } else {
            useFavoritesStore.getState().deleteFromFavorites(show);
        }

        const favoriteShows = useFavoritesStore.getState().favoriteShows;
        saveFavoritesToStorage(favoriteShows);

        return newIsFavorite;
    } catch (error) {
        addNotification('Ошибка при обновлении избранного', 'error');
    }
}