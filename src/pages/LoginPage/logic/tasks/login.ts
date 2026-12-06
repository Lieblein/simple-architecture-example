import { login as loginApi } from '@libs/api';
import useUserStore from '@store/userStore';

export default async function login(email: string) {
    const { access_token, user } = await loginApi(email);

    useUserStore.getState().setUser(user, access_token);
}
