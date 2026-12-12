import { useState } from 'react';
import { type IProps } from '../types';
import { formatDateTime } from '@libs/date';

export default function usePresenter(props: Readonly<IProps>) {
    const [isExpanded, setIsExpanded] = useState(false);

    const onToggle = () => {
        setIsExpanded((current) => !current);
    };

    return {
        lastCreated: formatDateTime(props.group.lastCreated),
        isExpanded,
        onToggle,
    };
}
