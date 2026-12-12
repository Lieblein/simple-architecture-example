import classNames from '@libs/classNames';
import { type IProps } from './types';
import usePresenter from './logic/usePresenter';
import EventsTimeline from './EventsTimeline';
import styles from './user-activity-group.module.css';

export default function UserActivityGroup(props: Readonly<IProps>) {
    const {
        className,
        group,
    } = props;

    const {
        userEmail,
        events,
    } = group;

    const {
        lastCreated,
        isExpanded,
        onToggle,
    } = usePresenter(props);

    return (
        <div className={ classNames(className, styles.group) }>
            <button
                type='button'
                className={ styles.header }
                aria-expanded={ isExpanded }
                onClick={ onToggle }
            >
                <div className={ styles.leftColumn }>
                    <svg
                        className={
                            classNames(
                                styles.chevron,
                                { [styles.chevronOpen]: isExpanded },
                            )
                        }
                        viewBox='0 0 24 24'
                        width='20'
                        height='20'
                        fill='none'
                        stroke='currentColor'
                        strokeWidth='2'
                        strokeLinecap='round'
                        strokeLinejoin='round'
                    >
                        <path d='M6 9L12 15L18 9' />
                    </svg>
                    <div className={ styles.name }>
                        { userEmail ?? 'Аноним' }
                    </div>
                </div>
                <div>
                    { lastCreated }
                </div>
            </button>
            {
                isExpanded &&
                <EventsTimeline events={ events } />
            }
        </div>
    );
}
