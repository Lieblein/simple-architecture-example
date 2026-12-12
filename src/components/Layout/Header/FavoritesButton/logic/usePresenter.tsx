import { useState, useRef, useEffect } from 'react';
import useFavoritesStore from '@store/favoritesStore';
import trackAnalyticsEvent from '@tasks/trackAnalyticsEvent';

export default function usePresenter() {
    const [popoverOpen, setPopoverOpen] = useState(false);
    const closePopover = () => setPopoverOpen(false);

    const favoriteShows = useFavoritesStore(({ favoriteShows }) => favoriteShows);

    const openFavorites = () => {
        trackAnalyticsEvent({
            type: 'click',
            name: 'favorites_open',
            properties: { count: favoriteShows.size },
        });

        setPopoverOpen(true);
    };

    const buttonRef = useRef<HTMLButtonElement | null>(null);
    const [anchorElement, setAnchorElement] = useState<HTMLButtonElement | null>(null);
    useEffect(() => { setAnchorElement(buttonRef.current); }, [popoverOpen]);

    return {
        openFavorites,
        popoverOpen,
        closePopover,
        favoriteCount: favoriteShows.size,
        buttonRef,
        anchorElement,
    };
}
