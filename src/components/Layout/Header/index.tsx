import classNames from '@libs/classNames';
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
        isAdmin,
        isLoggedIn,
        onLogin,
        onClickAnalytics,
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
                        {
                            isAdmin &&
                            <Button
                                className={ styles.button }
                                onClick={ onClickAnalytics }
                            >
                                Аналитика
                            </Button>
                        }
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
