import { login as loginApi } from '@libs/api';
import useUserStore from '@store/userStore';
import trackAnalyticsEvent from '@tasks/trackAnalyticsEvent';

export default async function login(email: string) {
    const { access_token, user } = await loginApi(email);

    useUserStore.getState().setUser(user, access_token);

    trackAnalyticsEvent({
        type: 'login',
        name: user.email,
        properties: { email: user.email },
    });
}
