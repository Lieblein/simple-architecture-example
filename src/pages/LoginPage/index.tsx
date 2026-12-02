import Input from '@components/Input';
import Button from '@components/Button';
import usePresenter from './logic/usePresenter';
import styles from './login-page.module.css';

export default function LoginPage() {
    const {
        borderRadius,
        email,
        error,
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
                >
                    Войти
                </Button>
            </form>
        </div>
    );
}
