import sendRequest from '@tasks/sendRequest';
import useUserStore from '@store/userStore';
import { type IUser } from '@api/user';

export default async function login(email: string) {
    const { access_token, user } = await sendRequest<{ access_token: string; user: IUser; }>(
        'POST',
        '/api/login',
        { email },
    );

    useUserStore.getState().setUser(user, access_token);
}
