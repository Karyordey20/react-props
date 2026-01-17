export const FoodItems = ({name,price,onOrder})=>{
    return(
        <div>
            <span>{name}-{price}</span>
            <button onClick={() => onOrder(name,price)}>order</button>
        </div>
    )
}