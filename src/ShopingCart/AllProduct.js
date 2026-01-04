import React, { useState } from 'react'
import OneProduct from './OneProduct';
import { ProductInfo } from '../ProductInfo';

 export const AllProduct = ({Cart,setCart}) => {
    var[items,setItems]=useState(ProductInfo);
  return (
    <div>
      {items.map((item)=>{
        return(<OneProduct item={item} Cart={Cart} setCart={setCart}></OneProduct>)
      })}
    </div>
  )
}

export default AllProduct
