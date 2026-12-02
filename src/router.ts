import {
    createRouter,
    createRootRoute,
    createRoute,
} from '@tanstack/react-router';
import ShowListPage from './pages/ShowListPage';
import LoginPage from './pages/LoginPage';
import App from './components/App';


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

const routeTree = rootRoute.addChildren([indexRoute, loginRoute]);

const router = createRouter({ routeTree });

export default router;

declare module '@tanstack/react-router' {
    interface Register {
        router: typeof router;
    }
}
