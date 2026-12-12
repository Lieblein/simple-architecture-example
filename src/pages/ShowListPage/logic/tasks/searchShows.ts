import addNotification from '@tasks/addNotification';
import useShowListStore from '@store/showListStore';
import { searchShows as searchShowsApi, type ISearchShowsParams } from '@libs/api';
import useUserStore from '@store/userStore';

const DEBOUNCE_TIMEOUT = 200;

let abortController: AbortController | null = null;
let debounceTimer: ReturnType<typeof setTimeout> | null = null;

const updateAbortController = () => {
    abortController?.abort();
    abortController = new AbortController();

    return abortController.signal;
};

const clearDebounceTimer = () => {
    if (debounceTimer !== null) {
        clearTimeout(debounceTimer);
        debounceTimer = null;
    }
};

const calcTotalPages = (total: number, size: number) => Math.ceil(total / size) || 1;

export default function searchShows(params: ISearchShowsParams) {
    const { query, page, genres } = params;

    const {
        setShows,
        setFilter,
        setTotalPages,
        setPage,
        setAvailableGenres,
        setIsLoading,
        reset,
    } = useShowListStore.getState();

    setFilter({ search: query, selectedGenres: genres });
    setPage(page);

    clearDebounceTimer();

    debounceTimer = setTimeout(
        async () => {
            try {
                if (query.trim() === '') {
                    reset();

                    return;
                }

                setIsLoading(true);

                const abortControllerSignal = updateAbortController();
                const { access_token, user } = useUserStore.getState();
                const {
                    items,
                    total,
                    size,
                    genres: availableGenres,
                } = await searchShowsApi(
                    params,
                    access_token,
                    abortControllerSignal,
                    user?.email ?? null,
                );

                setShows(items);

                const totalPages = calcTotalPages(total, size);
                setTotalPages(totalPages);

                setAvailableGenres(availableGenres);
            } catch (error) {
                if (error instanceof Error && error.name === 'AbortError') {
                    return null;
                }

                addNotification('Ошибка загрузки данных', 'error');
            } finally {
                setIsLoading(false);
            }
        },
        DEBOUNCE_TIMEOUT,
    );
}
