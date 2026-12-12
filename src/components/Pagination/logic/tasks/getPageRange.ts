import { type IPagination } from '@ui/pagination';

type PageItem = number | '...';

const ELLIPSIS: PageItem = '...';
const MAX_PAGES_WITHOUT_ELLIPSIS = 7;

export function getPageRange({ activePage, totalPages }: IPagination): PageItem[] {
    if (totalPages <= MAX_PAGES_WITHOUT_ELLIPSIS) {
        return getFullPageRange(totalPages);
    }

    return getTruncatedPageRange(activePage, totalPages);
}

function getFullPageRange(totalPages: number): PageItem[] {
    return Array.from({ length: totalPages }, (_, index) => index + 1);
}

function getTruncatedPageRange(activePage: number, totalPages: number): PageItem[] {
    const leftEllipsis = activePage > 3;
    const rightEllipsis = activePage < totalPages - 2;

    const start = leftEllipsis ? Math.max(2, activePage - 1) : 2;
    const end = rightEllipsis ? Math.min(totalPages - 1, activePage + 1) : totalPages - 1;

    const middlePages = Array.from(
        { length: end - start + 1 },
        (_, index) => start + index,
    );

    return [
        1,
        ...(leftEllipsis ? [ELLIPSIS] : []),
        ...middlePages,
        ...(rightEllipsis ? [ELLIPSIS] : []),
        totalPages,
    ];
}
