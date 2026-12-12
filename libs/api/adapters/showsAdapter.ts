import { sendRequest } from '../core';
import { type IShow } from '@api/show';

const ITEMS_PER_PAGE = 3;

export interface ISearchShowsParams {
    query: string;
    page: number;
    genres: string[];
}

export interface ISearchShowsResponse {
    total: number;
    page: number;
    size: number;
    items: IShow[];
    genres: string[];
}

export async function searchShows(
    params: ISearchShowsParams,
    access_token: string | null,
    abortControllerSignal?: AbortSignal,
    userEmail: string | null = null,
): Promise<ISearchShowsResponse> {
    const { query, page, genres } = params;

    const queryParams = new URLSearchParams({
        q: query.trim(),
        page: String(page),
        size: String(ITEMS_PER_PAGE),
    });

    if (genres.length > 0) {
        queryParams.set('genres', genres.join(','));
    }

    return await sendRequest<ISearchShowsResponse>(
        'GET',
        `/api/search/show?${queryParams.toString()}`,
        access_token,
        undefined,
        { abortControllerSignal, userEmail },
    );
}
