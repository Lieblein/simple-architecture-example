import { sendRequest } from '../core';
import { type IUser } from '@api/user';

export interface ILoginResponse {
    access_token: string;
    user: IUser;
}

export async function login(email: string): Promise<ILoginResponse> {
    return await sendRequest<ILoginResponse>(
        'POST',
        '/api/login',
        null,
        { email },
    );
}