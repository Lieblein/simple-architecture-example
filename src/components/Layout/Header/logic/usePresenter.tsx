import useUserStore from '@store/userStore';

export default function usePresenter() {
    const email = useUserStore(({ user }) => user?.email ?? null);

    return { email };
}