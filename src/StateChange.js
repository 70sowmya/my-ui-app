import { useState } from "react";
function StateChange()
{
    const[brand,setBrand]=useState("Ford");
    const[model,setModel]=useState("Abc");
    const[year,setYear]=useState("2021");
    const[color,setColor]=useState("Red");
    return(
<>
<h1>brand is {brand}</h1>
<h1>brand is {model}</h1>
<h1>brand is {year}</h1>
<h1>brand is {color}</h1>
<button onClick={()=>setBrand("asd")}>change brand</button>
<button onClick={()=>setModel("hjbn")}>change model</button>
<button onClick={()=>setYear("2022")}>change year</button>
<button onClick={()=>setColor("blue")}>change color</button>

</>
    );
}
export default StateChange;

