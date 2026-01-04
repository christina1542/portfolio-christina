import React from 'react'
import OneProduct from './OneProduct'

export const Cart = ({Cart,setCart}) => {
  return (
    <div>
      {Cart.map((item)=>{
        return(<OneProduct item={item} Cart={Cart} setCart={setCart}></OneProduct>)
      })}
    </div>
  )
}

export default Cart
