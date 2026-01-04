import React from 'react'

export const UseStateData = () => {
    var name="Jayesh";
    var ChangeName=()=>{
    console.log(name);
    name="Trishala";
    console.log(name);
    } 
  return (
    <div>
      <h3>{name}</h3>
      <button onClick={ChangeName}>Change Name</button>
    </div>
  )
}

export default UseStateData
