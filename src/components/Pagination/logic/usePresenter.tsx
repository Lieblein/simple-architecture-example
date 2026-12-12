import { useMemo } from 'react';
import trackAnalyticsEvent from '@tasks/trackAnalyticsEvent';
import { type IProps } from '../types';
import { getPageRange } from './tasks/getPageRange';

export default function usePresenter(props: IProps) {
    const {
        pagination,
        onChangeActivePage,
    } = props;
    const {
        activePage,
        totalPages,
    } = pagination;

    const canGoPrev = activePage > 1;
    const canGoNext = activePage < totalPages;

    const pageRange = useMemo(
        () => getPageRange(pagination),
        [pagination],
    );

    const goToPrevPage = () => {
        trackAnalyticsEvent({
            type: 'click',
            name: 'pagination_prev',
        });

        onChangeActivePage(activePage - 1);
    };

    const goToNextPage = () => {
        trackAnalyticsEvent({
            type: 'click',
            name: 'pagination_next',
        });

        onChangeActivePage(activePage + 1);
    };

    const goToPage = (page: number) => {
        trackAnalyticsEvent({
            type: 'click',
            name: 'pagination_page',
            properties: { page },
        });

        onChangeActivePage(page);
    };

    return {
        pageRange,
        canGoNext,
        canGoPrev,
        goToPrevPage,
        goToNextPage,
        goToPage,
    };
}
