import useFavoritesStore from '@store/favoritesStore';
import trackAnalyticsEvent from '@tasks/trackAnalyticsEvent';
import toggleFavorite from './tasks/toggleFavorite';
import { type IProps } from '../types';

export default function usePresenter(props: Readonly<IProps>) {
    const { show } = props;

    const isFavorite = useFavoritesStore(({ favoriteShows }) => favoriteShows.has(show.id));

    const onClick = () => {
        // TODO: isFetching + circular loader
        trackAnalyticsEvent({
            type: 'click',
            name: 'favorite_toggle',
            properties: {
                showId: show.id,
                showName: show.name,
                isFavorite: !isFavorite,
            },
        });

        toggleFavorite(show, !isFavorite);
    };

    return {
        isFavorite,
        onClick,
    };
}
