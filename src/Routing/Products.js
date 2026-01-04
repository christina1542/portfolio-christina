import React from 'react'
import { ItemsInfo } from '../ItemsInfo'
import { useState } from 'react'
import { Link } from 'react-router-dom'
const Products = () => {
    var[items,setItems]=useState(ItemsInfo);
    
  return (
    <div>
      {items.map((product)=>{
        // return <SingleProduct product={product}></SingleProduct>
        return (
            <div>
                <h3>{product.name}</h3>
                <Link to={`/products/${product.id}`}>click here for more info......</Link>
                </div>
        )
      })}
    </div>
  )
}

export default Products