interface CardProps {
    name: string,
    price: number,
    isS?: boolean
}
export function Card({name, price, isS = false}: CardProps) {
    return (<article>
        <h2>
            {name} {isS && <span style={{color: "red"}}>S</span>}
        </h2>
        <p>{price}</p>
    </article>)
}