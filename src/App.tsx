import { enableMapSet } from 'immer';
import { Outlet } from '@tanstack/react-router';
import Layout from '@components/Layout';

enableMapSet();

export default function App() {
    return (
        <Layout>
            <Outlet />
        </Layout>
    );
}
