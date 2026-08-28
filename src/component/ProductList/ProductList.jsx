import { ProductItem } from "../ProductItem/ProductItem"
import style from "./ProductList.module.css"

// const colors = [
//   "red",
//   "blue",
//   "green",
//   "yellow",
//   "orange",
//   "purple",
//   "pink",
//   "black",
//   "white",
//   "brown"
// ]
const colors = [
  "red",
  "blue",
  "green",
  "yellow",
]

function ProductList({products}) {
    return (
        <ul className={style.list}>{products.map((item,index)=>{
            
            return <ProductItem color={colors[index % colors.length]} key={item.id} {...item}/>
        })}</ul>
    )
}
export default ProductList