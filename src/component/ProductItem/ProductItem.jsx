// import style from "./ProductItem.module.css"
// export const ProductItem = ({name,category,price,quantity,color})=>{
//     console.log(color);
    
//     return <li style={{backgroundColor:color}} className={style.item}>
//         <h2 className={style.name}>{name}</h2>
//         <p className={style.category}>{category}</p>
//         <p className={style.price}>{price}</p>
//         <p className={`${quantity<10?style.minQuantity:style.quantity}`}>{quantity}</p>
//     </li>
// }

// import style from "./ProductItem.module.css"
// export const ProductItem = ({name,category,price,quantity,color})=>{
//     let priceClass

//     if (price < 0.5) {
//         priceClass = style.price1
//     } else if (price < 1) {
//         priceClass = style.price2
//     } else if (price < 1.5) {
//         priceClass = style.price3
//     } else {
//         priceClass = style.price4
//     }
    
//     return <li className={`${style.item} ${priceClass}`}>
//         <h2 className={style.name}>{name}</h2>
//         <p className={style.category}>{category}</p>
//         <p className={style.price}>{price}</p>
//         <p className={`${quantity<10?style.minQuantity:style.quantity}`}>{quantity}</p>
//     </li>
// }


import style from "./ProductItem.module.css"
export const ProductItem = ({name,category,price,quantity,color})=>{
    
    function randomColour() {
        const r = Math.floor(Math.random()*(255 - 1)+1)
        const g = Math.floor(Math.random()*(255 - 1)+1)
        const b = Math.floor(Math.random()*(255 - 1)+1)
        return `rgb(${r}, ${g}, ${b})`
    }

    const backgroundColor = randomColour()
   
    return <li style={{backgroundColor:backgroundColor}} className={`${style.item}`}>
        <h2 className={style.name}>{name}</h2>
        <p className={style.category}>{category}</p>
        <p className={style.price}>{price}</p>
        <p className={`${quantity<10?style.minQuantity:style.quantity}`}>{quantity}</p>
    </li>
}
