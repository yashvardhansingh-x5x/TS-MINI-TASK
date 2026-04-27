import type { PropsWithChildren, ReactNode } from "react";

interface CardProps extends PropsWithChildren {
    title: string;
    footer?: ReactNode;

}

export function Cardn({ title, footer, children }: CardProps) {
    return (
        <article>
            <h2>{title}</h2>
            {children}
            {footer && <footer>{footer}</footer>}
        </article>
    );
}