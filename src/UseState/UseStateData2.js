import React, { useState } from 'react'

const UseStateData2 = () => {
    var[num,setCounter]=useState(1);
    var valincrement=()=>{
        setCounter(num++);
    }
  return (
    <div>
      <h3>{num}</h3>
      <button onClick={valincrement}>Increment</button>
    </div>
  )
}

export default UseStateData2
