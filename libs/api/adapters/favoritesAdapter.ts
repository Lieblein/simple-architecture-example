import { sendRequest } from '../core';
import { type IShow } from '@api/show';

export async function getFavorites(access_token: string | null): Promise<IShow[]> {
    return await sendRequest<IShow[]>(
        'GET',
        '/api/favorite',
        access_token,
    );
}

export async function toggleFavorite(
    show: IShow,
    isFavorite: boolean,
    access_token: string | null,
): Promise<void> {
    const method = isFavorite ? 'POST' : 'DELETE';
    await sendRequest(
        method,
        `/api/favorite/${show.id}`,
        access_token,
        isFavorite ? show : undefined,
    );
}