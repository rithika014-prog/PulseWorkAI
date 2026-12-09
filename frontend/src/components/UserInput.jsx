import React from 'react'
import { useState } from 'react'
const UserInput = ()=> {
    const [Name,SetName]=useState("");
    return (
        <div>
            <h3>User Input</h3>
            <input 
            type='text'
            value={Name}
            onChange={(t)=>{SetName(t.target.value)}}
            placeholder='please enter value'
        />
        <p>welcome{Name}</p>
        </div>
    )
}

export default UserInput
