import useUserStore from '@store/userStore';
import { STORAGE_KEY } from './constants';

export function getStorageKey(): string {
    const email = useUserStore.getState().user?.email;
    return email ? `${STORAGE_KEY}_${email}` : STORAGE_KEY;
}