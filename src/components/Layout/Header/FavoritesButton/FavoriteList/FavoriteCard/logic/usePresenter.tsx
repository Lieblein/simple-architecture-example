import { useState } from 'react';
import { type IProps } from '../types';

export default function usePresenter(_props: Readonly<IProps>) {
    const [imageError, setImageError] = useState(false);

    const onImageError = () => {
        setImageError(true);
    };

    return {
        imageError,
        onImageError,
    };
}
