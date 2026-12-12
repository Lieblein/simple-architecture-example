import { type IShow } from '@api/show';
import useFavoritesStore from '@store/favoritesStore';
import useUserStore from '@store/userStore';
import addNotification from '@tasks/addNotification';
import { toggleFavorite as toggleFavoriteApi } from '@libs/api';
import { saveFavoritesToStorage } from '@tasks/favoritesStorage';

export default async function toggleFavorite(show: IShow, newIsFavorite: boolean) {
    const { access_token, user } = useUserStore.getState();
    if (!access_token) {
        addNotification('Войдите, чтобы добавлять в избранное', 'error');
        return;
    }

    try {
        await toggleFavoriteApi(show, newIsFavorite, access_token, user?.email ?? null);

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