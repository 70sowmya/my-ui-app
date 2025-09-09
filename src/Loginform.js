import { useState } from "react";

function Loginform()
{

    const[username,setUsername]=useState("");
    const[password,setPassword]=useState("");
    const handleSubmit=(e)=>{
        e.preventDefault();
        if(username==="" || password==="")
        {
            alert("both are required");
        }
        else{
            alert(`welcome, ${username}`);
        }
    }
    return(

        <>
        <form onSubmit={handleSubmit}>   
      <input type="text" value={username} placeholder="enter name"
      onChange={(e) => setUsername(e.target.value)}></input>
             <input type="password" value={password} placeholder="enter password"
      onChange={(e) => setPassword(e.target.value)}></input>

    <button>Submit</button>
        </form>
        
        </>
    );

}
export default Loginform;