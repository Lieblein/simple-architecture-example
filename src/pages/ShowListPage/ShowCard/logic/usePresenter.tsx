import { calculateBorderRadius } from '@tasks/borderRadius';
import { IProps } from '../types';
import { useMemo } from 'react';

const MIN = 20;
const MAX = 100;

export default function usePresenter({ show }: IProps) {
    const borderRadius = useMemo(() => calculateBorderRadius(show.id, MIN, MAX), [show.id]);

    return {
        borderRadius,
    };
}
