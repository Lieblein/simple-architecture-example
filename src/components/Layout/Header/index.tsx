import classNames from '@utils/classNames';
import usePresenter from './logic/usePresenter';
import FavoritesButton from './FavoritesButton';
import styles from './header.module.css';
import Button from '@components/Button';

interface IProps {
    className?: string;
}

export default function Header(props: Readonly<IProps>) {
    const { className } = props;
    const {
        email,
        isLoggedIn,
        onLogin,
        onLogout,
    } = usePresenter();

    return (
        <div className={ classNames(className, styles.header) }>
            {
                isLoggedIn
                ? <>
                    <div className={ styles.email }>
                        E-mail: { email }
                    </div>
                    <div className={ styles.buttons }>
                        <Button
                            className={ styles.button }
                            onClick={ onLogout }
                        >
                            Выйти из приложения
                        </Button>
                        <FavoritesButton />
                    </div>
                </>
                : <>
                    <div />
                    <Button
                        className={ styles.button }
                        onClick={ onLogin }
                    >
                        Войти в приложение
                    </Button>
                </>
            }
        </div>
    );
}
