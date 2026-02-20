import React from 'react';
import { cn } from '../../utils/cn';
import styles from './Card.module.css';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
    title?: string;
    description?: string;
    footer?: React.ReactNode;
}

export const Card = React.forwardRef<HTMLDivElement, CardProps>(
    ({ className, title, description, footer, children, ...props }, ref) => {
        return (
            <div ref={ref} className={cn(styles.card, className)} {...props}>
                {(title || description) && (
                    <div className={styles.header}>
                        {title && <h3 className={styles.title}>{title}</h3>}
                        {description && <p className={styles.description}>{description}</p>}
                    </div>
                )}
                <div className={styles.content}>{children}</div>
                {footer && <div className={styles.footer}>{footer}</div>}
            </div>
        );
    }
);

Card.displayName = 'Card';
