import {
    createRouter,
    createRootRoute,
    createRoute,
    redirect,
} from '@tanstack/react-router';
import ShowListPage from './pages/ShowListPage';
import LoginPage from './pages/LoginPage';
import AnalyticsPage from './pages/AnalyticsPage';
import App from './App';
import useUserStore from '@store/userStore';
import checkIsAdmin from '@tasks/checkIsAdmin';
import trackAnalyticsEvent from '@tasks/trackAnalyticsEvent';

const rootRoute = createRootRoute({ component: App });

const indexRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: '/',
    component: ShowListPage,
});

const loginRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: '/login',
    component: LoginPage,
});

const analyticsRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: '/analytics',
    component: AnalyticsPage,
    beforeLoad: () => {
        const email = useUserStore.getState().user?.email ?? null;

        if (!checkIsAdmin(email)) {
            throw redirect({ to: '/' });
        }
    },
});

const routeTree = rootRoute.addChildren([
    indexRoute,
    loginRoute,
    analyticsRoute,
]);

const router = createRouter({ routeTree });

let lastTrackedHref: string | null = null;

const trackPageView = (pathname: string, href: string, search: string) => {
    if (href === lastTrackedHref) {
        return;
    }

    lastTrackedHref = href;

    trackAnalyticsEvent({
        type: 'page_view',
        name: pathname,
        properties: {
            path: pathname,
            search,
        },
    });
};

router.subscribe(
    'onResolved',
    ({ toLocation }) => {
        trackPageView(toLocation.pathname, toLocation.href, toLocation.searchStr);
    },
);

trackPageView(
    router.state.location.pathname,
    router.state.location.href,
    router.state.location.searchStr,
);

export default router;

declare module '@tanstack/react-router' {
    interface Register {
        router: typeof router;
    }
}
