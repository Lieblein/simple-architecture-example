import Input from '@components/Input';
import Button from '@components/Button';
import usePresenter from './logic/usePresenter';
import styles from './login-page.module.css';

export default function LoginPage() {
    const {
        borderRadius,
        email,
        error,
        isFetching,
        onChangeEmail,
        onSubmit,
    } = usePresenter();

    return (
        <div className={ styles.page }>
            <form
                className={ styles.form }
                style={{ borderRadius }}
            >
                <div>
                    <Input
                        className={ styles.input }
                        name='email'
                        value={ email }
                        onChange={ onChangeEmail }
                        placeholder='E-mail'
                    />
                    {
                        error &&
                        <div className={ styles.error }>
                            { error }
                        </div>
                    }
                </div>
                <Button
                    type='submit'
                    onClick={ onSubmit }
                    disabled={ isFetching }
                >
                    Войти
                </Button>
            </form>
        </div>
    );
}
