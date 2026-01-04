import React, { useState } from 'react'

export const UseStateData1 = () => {
    // var name="Jayesh";
    var[name,setName]=useState("Jayesh");
    var ChangeName=()=>{
      console.log(name);
    setName("Trishala");
    console.log(name);

    }
    
    
  return (
    <div>
      <h3>{name}</h3>
      <button onClick={ChangeName}>Change Name</button>
    </div>
  )
}

export default UseStateData1
