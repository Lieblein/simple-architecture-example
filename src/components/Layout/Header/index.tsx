import classNames from '@utils/classNames';
import usePresenter from './logic/usePresenter';
import FavoritesButton from './FavoritesButton';
import LogoutButton from './LogoutButton';
import styles from './header.module.css';

interface IProps {
    className?: string;
}

export default function Header(props: Readonly<IProps>) {
    const { className } = props;
    const { email } = usePresenter();

    return (
        <div className={ classNames(className, styles.header) }>
            {
                email &&
                <>
                    <div className={ styles.email }>
                        E-mail: { email }
                    </div>
                    <div className={ styles.buttons }>
                        <LogoutButton />
                        <FavoritesButton />
                    </div>
                </>
            }
        </div>
    );
}
