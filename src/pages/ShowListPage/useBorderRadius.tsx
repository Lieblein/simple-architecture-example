import { useMemo } from 'react';
import { calculateBorderRadius } from '@tasks/calculateBorderRadius';

export default function useBorderRadius(id: number, min: number, max: number) {
    return useMemo(
        () => calculateBorderRadius(id, min, max),
        [id, min, max],
    );
}
