import { enableMapSet } from 'immer';
import { Outlet } from '@tanstack/react-router';
import Layout from '@components/Layout';
import usePresenter from './logic/usePresenter';

enableMapSet();

export default function App() {
    const {} = usePresenter();

    return (
        <Layout>
            <Outlet />
        </Layout>
    );
}
