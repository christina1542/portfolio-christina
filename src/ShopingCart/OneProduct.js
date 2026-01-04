import React from 'react'

 export const OneProduct = ({item,Cart,setCart}) => {
    var {id,name,price,image}=item;
    var addProductToCart=(item)=>{
        setCart([...Cart,item]);
    }
    var removeProductFromCart=(item)=>{
        var balanceItems=Cart.filter((i)=>{
            return(item.id!==i.id)
        })
        setCart(balanceItems)
    }
  return (
    <div>
      <h3>Name:{name}</h3>
      <h3><i>Rs.{price}</i></h3>
      <img src={image} alt={name} width="130px"/>
      <button onClick={()=>{addProductToCart(item)}}>Add Product to cart</button>
      <button onClick={()=>{removeProductFromCart(item)}}>Remove Product From cart</button>
    </div>
  )
}

export default OneProduct
