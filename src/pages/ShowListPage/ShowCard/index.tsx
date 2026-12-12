import classNames from '@libs/classNames';
import FavoriteToggleButton from './FavoriteToggleButton';
import usePresenter from './logic/usePresenter';
import styles from './show-card.module.css';
import { type IProps } from './types';

export default function ShowCard(props: Readonly<IProps>) {
    const { className, show } = props;
    const {
        name,
        image,
        genres,
    } = show;

    const {
        borderRadius,
        showFavoriteButton,
        showCardHaveMinimalismDesign,
        onShowCardClick,
    } = usePresenter(props);

    return (
        <div
            onClick={ onShowCardClick }
            className={ classNames(className, styles.card, { [styles.minimalism]: showCardHaveMinimalismDesign }) }
            style={{ borderRadius: borderRadius }}
        >
            <div className={ styles.header }>
                <h4 className={ styles.name }>
                    { name.toLowerCase() }
                </h4>
                {
                    showFavoriteButton &&
                    <FavoriteToggleButton show={ show } />
                }
            </div>
            <div className={ styles.imageContainer }>
                {
                    image &&
                    <>
                        <img
                            className={ styles.image }
                            src={ image.original }
                            alt={ name }
                        />
                        <div className={ styles.overlay } />
                    </>
                }
            </div>
            <div className={ styles.footer }>
                {
                    genres.map((genre) => (
                        <div
                            key={ genre }
                            className={ styles.genre }
                        >
                            { genre.toLowerCase() }
                        </div>
                    ))
                }
            </div>
        </div>
    );
}
