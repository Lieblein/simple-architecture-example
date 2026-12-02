import React, { useMemo, useState } from 'react';
import random from 'lodash/random';
import { calculateBorderRadius } from '@tasks/borderRadius';
import validateEmail from '@tasks/validateEmail';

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
    };

    const onSubmit = (event: React.MouseEvent) => {
        event.preventDefault();

        const error = validateEmail(email);
        setError(error);
        if (error) {
            return;
        }
    };

    return {
        borderRadius,
        email,
        error,
        onChangeEmail,
        onSubmit,
    };
}
