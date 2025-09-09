import { useEffect, useState } from "react";

function Count()
{
    const[Cnt,setCnt]=useState(0);

    return(
<>
<button onClick={setCnt((Cnt)=>Cnt+1)}>Increment</button>
<button onClick={setCnt((Cnt)=>Cnt-1)}>Decrement</button>
</>

    );
}
export default Count;