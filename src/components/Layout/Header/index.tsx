import classNames from '@utils/classNames';
import styles from './header.module.css';

interface IProps {
    className?: string;
}

export default function Header(props: Readonly<IProps>) {
    const { className } = props;

    return (
        <div className={ classNames(className, styles.header) }>
            Header
        </div>
    );
}
