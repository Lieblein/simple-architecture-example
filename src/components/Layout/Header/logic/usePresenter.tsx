import useUserStore from '@store/userStore';
import { useNavigate } from '@tanstack/react-router';
import logout from './tasks/logout';

export default function usePresenter() {
    const email = useUserStore(({ user }) => user?.email ?? null);

    const navigate = useNavigate();
    const onLogin = () => {
        navigate({ to: '/login' });
    };

    const onLogout = () => {
        logout();
    };

    return {
        email,
        isLoggedIn: email !== null,
        onLogin,
        onLogout,
    };
}