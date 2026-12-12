import { useShallow } from 'zustand/shallow';
import useShowListStore from '@store/showListStore';
import trackAnalyticsEvent from '@tasks/trackAnalyticsEvent';
import searchShows from '../../logic/tasks/searchShows';

export default function usePresenter() {
    const {
        filter,
        pagination,
    } = useShowListStore(
        useShallow(({
            filter,
            pagination,
        }) => ({
            filter,
            pagination,
        })),
    );
    const onReset = () => {
        trackAnalyticsEvent({
            type: 'click',
            name: 'filter_reset',
        });

        searchShows({
            query: '',
            genres: [],
            page: 1,
        });
    };

    const onChangeSearch = (search: string) => {
        trackAnalyticsEvent({
            type: 'input',
            name: 'search',
            properties: { value: search },
        });

        searchShows({
            query: search,
            genres: filter.selectedGenres,
            page: pagination.activePage,
        });
    };

    const onChangeSelectedGenres = (genres: string[]) => {
        searchShows({
            query: filter.search,
            genres,
            page: pagination.activePage,
        });
    };

    return {
        filter,
        onChangeSearch,
        onChangeSelectedGenres,
        onReset,
    };
}
