import classNames from '@libs/classNames';
import { type IProps } from './types';
import usePresenter from './logic/usePresenter';
import styles from './events-timeline.module.css';

export default function EventsTimeline(props: Readonly<IProps>) {
    const { className } = props;

    const { timelineEvents } = usePresenter(props);

    return (
        <ol className={ classNames(className, styles.timeline) }>
            {
                timelineEvents.map(({ id, title, created, details, tone }) => (
                    <li
                        key={ id }
                        className={ styles.timelineItem }
                    >
                        <span className={ classNames(styles.marker, styles[tone]) } />
                        <div className={ styles.event }>
                            <div className={ styles.header }>
                                <span className={ styles.title }>
                                    { title }
                                </span>
                                <time className={ styles.created }>
                                    { created }
                                </time>
                            </div>
                            {
                                details &&
                                <div className={ styles.details }>
                                    { details }
                                </div>
                            }
                        </div>
                    </li>
                ))
            }
        </ol>
    );
}
