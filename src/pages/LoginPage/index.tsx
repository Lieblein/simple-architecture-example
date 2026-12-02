import classNames from '@utils/classNames';
import { type IProps } from './types';
import usePresenter from './logic/usePresenter';
import styles from './login-page.module.css';

export default function LoginPage(props: Readonly<IProps>) {
    const {  } = props;
    const {} = usePresenter(props);

    return (
        <div>
            LoginPage
        </div>
    );
}
