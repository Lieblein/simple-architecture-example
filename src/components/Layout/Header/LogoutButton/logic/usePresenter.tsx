import logout from './tasks/logout';

export default function usePresenter() {
    const onLogout = () => {
        logout();
    };

    return { onLogout };
}