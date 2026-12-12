import { calculateBorderRadius } from '@tasks/calculateBorderRadius';
import { IProps } from '../types';
import { useMemo } from 'react';
import useUserStore from '@store/userStore';
import { useFeatureFlags } from '@libs/api';

const MIN = 20;
const MAX = 100;

export default function usePresenter({ show }: IProps) {
    const borderRadius = useMemo(() => calculateBorderRadius(show.id, MIN, MAX), [show.id]);

    const user = useUserStore(({ user }) => user);
    const { featureFlags } = useFeatureFlags();

    return {
        showFavoriteButton: user !== null,
        borderRadius: featureFlags?.showCardHaveMinimalismDesign ? undefined : borderRadius,
        showCardHaveMinimalismDesign: featureFlags?.showCardHaveMinimalismDesign,
    };
}
