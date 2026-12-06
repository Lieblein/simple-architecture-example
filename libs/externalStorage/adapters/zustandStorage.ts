import { type StateStorage } from 'zustand/middleware';

export function createExternalStorage(): StateStorage {
    return {
        getItem: (key: string) => localStorage.getItem(key),
        setItem: (key: string, value: string) => localStorage.setItem(key, value),
        removeItem: (key: string) => localStorage.removeItem(key),
    };
}