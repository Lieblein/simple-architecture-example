import { useEffect, useState } from 'react';
import { subscribeOnServerEvent } from '../core/sse';

export interface IFeatureFlags {
    showCardHaveMinimalismDesign: boolean;
}

export function useFeatureFlags() {
    const [featureFlags, setFeatureFlags] = useState<IFeatureFlags | undefined>();
    const [error, setError] = useState<string | null>(null);

    useEffect(
        () => {
            const { unsubscribe } = subscribeOnServerEvent<IFeatureFlags>(
                '/api/feature-flags',
                {
                    onPublish: setFeatureFlags,
                    onError: (event) => {
                        console.log(event);
                        setError('Ошибка при загрузке feature flags');
                    },
                },
            );

            return unsubscribe;
        },
        [],
    );

    return {
        featureFlags,
        error,
    };
}
