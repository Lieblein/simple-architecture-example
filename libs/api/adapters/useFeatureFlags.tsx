import { useEffect, useState } from 'react';
import { trackEvent } from '../../analytics';
import { subscribeOnServerEvent } from '../core/sse';

export interface IFeatureFlags {
    showCardHaveMinimalismDesign: boolean;
}

let lastTrackedFeatureFlagsKey: string | null = null;

export function useFeatureFlags(userEmail: string | null) {
    const [featureFlags, setFeatureFlags] = useState<IFeatureFlags | undefined>();
    const [error, setError] = useState<string | null>(null);

    useEffect(
        () => {
            const { unsubscribe } = subscribeOnServerEvent<IFeatureFlags>(
                '/api/feature-flags',
                {
                    onPublish: (flags) => {
                        setFeatureFlags(flags);

                        const key = `${userEmail ?? ''}:${JSON.stringify(flags)}`;

                        if (key !== lastTrackedFeatureFlagsKey) {
                            lastTrackedFeatureFlagsKey = key;
                            trackEvent(
                                {
                                    type: 'feature_flags',
                                    name: 'received',
                                    properties: { flags },
                                },
                                userEmail,
                            );
                        }
                    },
                    onError: (event) => {
                        console.log(event);
                        setError('Ошибка при загрузке feature flags');
                    },
                },
            );

            return unsubscribe;
        },
        [userEmail],
    );

    return {
        featureFlags,
        error,
    };
}
