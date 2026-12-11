import { Children } from 'react';
import styles from './BusinessCard.module.css'

const BusinessCard = ({ children, variant = 'default', ...props }: any) => {

    const className = [
        styles.businessCard,
        styles[variant],
    ].filter(Boolean).join(' ');

    return (
        <article className={className} {...props}>
            {Children.map(children, child => <>{child}</>)}
        </article>
    )
}

export default BusinessCard;