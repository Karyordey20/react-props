import { FoodItems } from "./FoodItems"

export const Food = ()=>{
    const handleOrder = (itemName,itemPrice) =>{
        alert(`you have an order of ${itemName} at $${itemPrice} price`)
        // console.log(itemName,itemPrice)
    }
    return(
        <>
        <FoodItems name='rice' price="100" onOrder={handleOrder}/>
        <FoodItems name='Gari' price="200" onOrder={handleOrder}/>
        <FoodItems name='Epa' price="50" onOrder={handleOrder}/>
        </>
    )
}