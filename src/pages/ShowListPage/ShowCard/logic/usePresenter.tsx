import { useMemo } from 'react';
import { calculateBorderRadius } from '@tasks/calculateBorderRadius';
import useUserStore from '@store/userStore';
import { useFeatureFlags } from '@libs/api';
import trackAnalyticsEvent from '@tasks/trackAnalyticsEvent';
import { type IProps } from '../types';

const MIN = 20;
const MAX = 100;

export default function usePresenter({ show }: Readonly<IProps>) {
    const borderRadius = useMemo(() => calculateBorderRadius(show.id, MIN, MAX), [show.id]);

    const user = useUserStore(({ user }) => user);
    const { featureFlags } = useFeatureFlags(user?.email ?? null);

    const onShowCardClick = () => {
        trackAnalyticsEvent({
            type: 'click',
            name: 'show_card',
            properties: { showId: show.id },
        });
    };

    return {
        showFavoriteButton: user !== null,
        borderRadius: featureFlags?.showCardHaveMinimalismDesign ? undefined : borderRadius,
        showCardHaveMinimalismDesign: featureFlags?.showCardHaveMinimalismDesign,
        onShowCardClick,
    };
}
