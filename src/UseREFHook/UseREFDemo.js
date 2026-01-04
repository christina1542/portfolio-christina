import React from 'react'
import { useRef } from 'react'

export const UseREFDemo = () => {
    var divContainer=useRef(null);
    var h1Container=useRef(null);
    var formContainer=useRef(null);

    var changeH1=()=>{
        h1Container.current.style.color="blue";
        h1Container.current.style.backgroundColor="pink";
    }
    var changeDiv=()=>{
        divContainer.current.style.border="2px solid green";
    }
    var loadData=()=>{
        formContainer.current.children[0].value="abc";
         formContainer.current.children[1].value="DEF";
          formContainer.current.children[2].value="xyz";
    }
  return (
    <div ref={divContainer} onClick={changeDiv}>
        <h1 ref={h1Container} onClick={changeH1}>Welcome to UseREF Hook</h1>
      <form ref={formContainer}>
        <input type='text' id='first'/>
        <input type='text' id='second'/>
        <input type='text' id='third'/>
        
      </form>
      <button onClick={loadData}>Load</button>
    </div>
  )
}

export default UseREFDemo
