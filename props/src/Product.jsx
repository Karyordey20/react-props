"use client"
export const Product = ()=>{
    const data = [
        {
            id:"1",
            name:"women shoe",
            category:"wear",
            price:29.9,
            color:"white",
            instock:true
        },
        {
             id:"2",
            name:"Body spray",
            category:"perfume",
            price:15,
            color:"white",
            // quantity:5,
            instock:true
        },
        {
            id:"3",
            name:"Cooking pot",
            category:"kitchen",
            price:20,
            color:"black",
            // quantity:0,
            instock:false
        }
    ]
    const renderPRT = data.map(product =>{
        return(
            <div key={/*crypto.randomUUID()*/ product.id}>
                <h1>{product.name}</h1>
                 <p>{product.category}</p>
                 <p>{product.price}</p>
                <p>{product.color}</p>
                <p>{product.instock ? "in stock":"out of stock"}</p>
            </div>
        )
        //     const renderPrdt = data.filter(product => product.price === 15).map((product) =>{
    })
//         return(
//             <div key={product.id}>
//                 <h1>{product.name}</h1>
//                 <p>{product.category}</p>
//                 <p>{product.price}</p>
//                 <p>{product.color}</p>
//                 <p>{product.instock}</p>
//             </div>
//         )
//     })

  return(
        <div>
            {renderPRT}
        </div>
  )

}