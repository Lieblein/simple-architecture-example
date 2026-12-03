import { calculateBorderRadius } from '@tasks/borderRadius';
import { IProps } from '../types';
import { useMemo } from 'react';
import useUserStore from '@store/userStore';

const MIN = 20;
const MAX = 100;

export default function usePresenter({ show }: IProps) {
    const borderRadius = useMemo(() => calculateBorderRadius(show.id, MIN, MAX), [show.id]);

    const user = useUserStore(({ user }) => user);

    return {
        borderRadius,
        showFavoriteButton: user !== null,
    };
}
