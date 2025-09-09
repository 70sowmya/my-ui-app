import { useState } from "react";

function Onchangeselect()
{
    const [name,setName]=useState("");
    const handleChange=(e)=>{
        setName(e.target.value);
    }
    return(
        <>
        <select value={name} onChange={handleChange}>
            <option value="US">US</option>
            <option value="India">INDIA</option>
            <option value="Japan">japan</option>

        </select>
        <p>you selected:<b>{name}</b></p>
        </>
    );
}
export default Onchangeselect;