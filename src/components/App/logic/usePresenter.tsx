import useUserStore from '@store/userStore';
import { useNavigate } from '@tanstack/react-router';
import { useEffect } from 'react';

export default function usePresenter() {
    const navigate = useNavigate();

    const user = useUserStore(({ user }) => user);

    useEffect(
        () => {
            if (!user && window.location.pathname !== '/login') {
                navigate({ to: '/login' });
            }
        },
        [user, navigate],
    );


    return {};
}
