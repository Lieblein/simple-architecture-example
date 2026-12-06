import { type IUser } from '@api/user';

const AUTH_KEY = 'auth';

export interface IStoredAuthData {
    user: IUser | null;
    access_token: string | null;
}

export function getAuthDataFromStorage(): IStoredAuthData | null {
    const json = localStorage.getItem(AUTH_KEY);
    if (!json) return null;

    try {
        return JSON.parse(json) as IStoredAuthData;
    } catch {
        return null;
    }
}

export function setAuthDataToStorage(user: IUser | null, access_token: string | null): void {
    const data: IStoredAuthData = {
        user,
        access_token ,
    };
    localStorage.setItem(AUTH_KEY, JSON.stringify(data));
}

export function removeAuthDataFromStorage(): void {
    localStorage.removeItem(AUTH_KEY);
}