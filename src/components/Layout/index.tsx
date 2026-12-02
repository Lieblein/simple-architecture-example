import { type ReactNode } from 'react';
import classNames from '@utils/classNames';
import Notifications from './Notifications';
import Header from './Header';
import styles from './layout.module.css';

interface IProps {
    className?: string;
    children: ReactNode;
}

export default function Layout(props: Readonly<IProps>) {
    const { className, children } = props;

    return (
        <div className={ classNames(className, styles.layout) }>
            <Header />
            <div className={ styles.content }>
                { children }
            </div>
            <Notifications />
        </div>
    );
}
