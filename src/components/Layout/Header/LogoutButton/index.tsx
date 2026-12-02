import Button from '@components/Button';
import { type IProps } from './types';
import usePresenter from './logic/usePresenter';
import styles from './logout-button.module.css';
import classNames from '@utils/classNames';

export default function LogoutButton(props: Readonly<IProps>) {
    const { className } = props;
    const { onLogout } = usePresenter();

    return (
        <Button
            className={ classNames(className, styles.button) }
            onClick={ onLogout }
        >
            Выйти из приложения
        </Button>
    );
}