import { create } from 'zustand';
import { type IUser } from '@api/user';

interface IUserState {
    user: IUser | null;
    access_token: string | null;
}

interface IUserActions {
    setUser: (user: IUser, access_token: string) => void;
    reset: () => void;
}

type UserStore = IUserState & IUserActions;

const useUserStore = create<UserStore>()((set) => ({
    user: null,
    access_token: null,

    setUser: (user, access_token) => set({ user, access_token }),

    reset: () => set({ user: null, access_token: null }),
}));

export default useUserStore;
