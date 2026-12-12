import React, { useMemo, useState } from 'react';
import random from 'lodash/random';
import { calculateBorderRadius } from '@tasks/calculateBorderRadius';
import trackAnalyticsEvent from '@tasks/trackAnalyticsEvent';
import validateEmail from './tasks/validateEmail';
import login from './tasks/login';
import { useNavigate } from '@tanstack/react-router';

export default function usePresenter() {
    const borderRadius = useMemo(
        () => {
            const randomId = random(1, 10000);
            return calculateBorderRadius(randomId, 20, 100);
        },
        [],
    );

    const [email, setEmail] = useState('');
    const [error, setError] = useState<string | null>(null);

    const onChangeEmail = (value: string) => {
        setEmail(value);
        setError(validateEmail(value));

        trackAnalyticsEvent({
            type: 'input',
            name: 'email',
            properties: { value },
        });
    };

    const [isFetching, setIsFetching] = useState(false);
    const navigate = useNavigate();

    const onSubmit = async (event: React.MouseEvent) => {
        event.preventDefault();

        const error = validateEmail(email);
        setError(error);

        trackAnalyticsEvent({
            type: 'click',
            name: 'login_submit',
            properties: { valid: error === null },
        });

        if (error) {
            return;
        }

        try {
            setIsFetching(true);
            await login(email);
            navigate({ to: '/' });
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Login failed');
        } finally {
            setIsFetching(false);
        }
    };

    return {
        borderRadius,
        email,
        error,
        isFetching,
        onChangeEmail,
        onSubmit,
    };
}
