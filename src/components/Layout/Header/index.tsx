import classNames from '@utils/classNames';
import FavoritesButton from './FavoritesButton';
import styles from './header.module.css';

interface IProps {
    className?: string;
}

export default function Header(props: Readonly<IProps>) {
    const { className } = props;

    return (
        <div className={ classNames(className, styles.header) }>
            <div className={ styles.email }>
                E-mail: TODO:
            </div>
            <FavoritesButton />
        </div>
    );
}
