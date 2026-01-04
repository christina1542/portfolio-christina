import React, { useState } from 'react'

 export const MultiInputForm = () => {
    var[person,setPerson]=useState({uname:"", uemail:"",uage:"",upass:""});
    var[people,setPeople]=useState([]);
    var changeData=(event)=>{
      console.log(event.target.id);
      console.log(event.target.value);
      var key=event.target.id;
      var value=event.target.value;
      setPerson({...person,[key]:value});
    }
    var handleSubmit=(event)=>{
      event.preventDefault();
      if(person.uname && person.uemail && person.uage && person.upass)
{
  setPeople((p)=>{return [...p,person]})
}
setPerson({uname:"",uemail:"",uage:"",upass:""})
      
    }
  return (
    <div>
      <form  onSubmit={handleSubmit}>
        <label>UserName</label>
            <input type="text" id="uname" onChange={changeData} value={person.uname}/><br/>
            <label>UserEmail</label>
            <input type="email" id="uemail" onChange={changeData} value={person.uemail}/><br/>
            <label>UserAge</label>
            <input type="number" id="uage" onChange={changeData} value={person.uemail}/><br/>
            <label>Password</label>
            <input type="password" id="upass" onChange={changeData} value={person.upass} /><br/>
            <input type="submit" value="submit"></input>
      </form>
      <h3>{person.uname}---{person.uemail}---{person.uage}---{person.upass}</h3>
      {people.map((person)=>{
        return (<div>
          <h2>{person.uname}---{person.uemail}---{person.uage}---{person.upass}</h2>
        </div>)
      })}
    </div>
  )
}

export default MultiInputForm
