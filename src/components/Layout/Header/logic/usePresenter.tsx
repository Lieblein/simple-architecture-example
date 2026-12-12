import useUserStore from '@store/userStore';
import { useNavigate } from '@tanstack/react-router';
import checkIsAdmin from '@tasks/checkIsAdmin';
import trackAnalyticsEvent from '@tasks/trackAnalyticsEvent';
import logout from './tasks/logout';

export default function usePresenter() {
    const email = useUserStore(({ user }) => user?.email ?? null);

    const navigate = useNavigate();
    const onLogin = () => {
        trackAnalyticsEvent({
            type: 'click',
            name: 'login_button',
        });

        navigate({ to: '/login' });
    };

    const onClickAnalytics = () => {
        trackAnalyticsEvent({
            type: 'click',
            name: 'analytics_button',
        });

        navigate({ to: '/analytics' });
    };

    const onLogout = () => {
        logout();
        navigate({ to: '/' });
    };

    return {
        email,
        isAdmin: checkIsAdmin(email),
        isLoggedIn: email !== null,
        onLogin,
        onClickAnalytics,
        onLogout,
    };
}