import React, { useState } from 'react'
import { useParams } from 'react-router-dom'

import { ItemsInfo } from '../ItemsInfo';

 export const SingleProduct = () => {
  var {productId}=useParams();
  var item=ItemsInfo.find((p)=>{
    return p.id===parseInt(productId);
  })
  return (
    <div>
      <h3>Id:{item.id}</h3>
      <h3>Name:{item.name}</h3>
      <img src={item.image} alt="not found" height="150px" width="200px"></img>
      <h3>Price:{item.price}</h3>
    </div>
  )
}


