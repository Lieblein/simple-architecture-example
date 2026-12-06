import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { type IUser } from '@api/user';
import { createExternalStorage } from '@libs/externalStorage';

interface IUserState {
    user: IUser | null;
    access_token: string | null;
}

interface IUserActions {
    setUser: (user: IUser, access_token: string) => void;
    reset: () => void;
}

type UserStore = IUserState & IUserActions;

const useUserStore = create<UserStore>()(
    persist(
        (set) => ({
            user: null,
            access_token: null,

            setUser: (user, access_token) => set({ user, access_token }),

            reset: () => set({ user: null, access_token: null }),
        }),
        {
            name: 'auth',
            storage: createJSONStorage(createExternalStorage),
        }
    )
);

export default useUserStore;
