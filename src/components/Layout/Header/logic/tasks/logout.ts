import useFavoritesStore from '@store/favoritesStore';
import useUserStore from '@store/userStore';
import trackAnalyticsEvent from '@tasks/trackAnalyticsEvent';

export default async function logout() {
    const { user } = useUserStore.getState();

    trackAnalyticsEvent({
        type: 'logout',
        name: user?.email ?? null,
        properties: { email: user?.email ?? null },
    });

    useUserStore.getState().reset();
    useFavoritesStore.getState().resetFavorites();
}
