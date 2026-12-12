import usePresenter from './logic/usePresenter';
import UserActivityGroup from './UserActivityGroup';
import styles from './analytics-page.module.css';
import classNames from '@libs/classNames';

export default function AnalyticsPage() {
    const {
        groups,
        isLoading,
    } = usePresenter();

    return (
        <div className={ styles.page }>
            <div className={ styles.header }>
                <h1>
                    Статистика аналитики
                </h1>
                {
                    !isLoading &&
                    <span>
                        Групп: { groups.length }
                    </span>
                }
            </div>
            {
                !isLoading &&
                groups.length > 0 &&
                <ul className={ styles.list }>
                    {
                        groups.map((group, index) => (
                            <li
                                key={ group.userEmail ?? 'null' }
                                className={ styles.item }
                            >
                                <UserActivityGroup
                                    className={ styles.user }
                                    group={ group }
                                />
                                {
                                    index !== groups.length - 1 &&
                                    <hr className={ styles.separator } />
                                }
                            </li>
                        ))
                    }
                </ul>
            }
            {
                isLoading &&
                <ul className={ styles.list }>
                    {
                        [1, 2, 3, 4, 5].map((key) => (
                            <li
                                key={ key }
                                className={ styles.item }
                            >
                                <div
                                    className={ classNames(styles.user, styles.skeleton) }
                                    style={{ animationDelay: `${0.1 * key}s` }}
                                />
                                {
                                    key !== 5 &&
                                    <hr className={ styles.separator } />
                                }
                            </li>
                        ))
                    }
                </ul>
            }
        </div>
    );
}
