import { useState } from "react";

function Movie()
{  
const [MovieDetails,setMovieDetails]=useState({
    name:"lovereddy",
    ticketcost:"300",
    heroin:"sravani"
});
const updateDetails=()=>{
    setMovieDetails(chng=>
{
    return{...chng,name:"kanchana",ticketcost:"350",heroin:"lakshmiray"};
}
);
}

    return(
        <>
        <h2>my favourite movie is {MovieDetails.name} ticket cost is {MovieDetails.ticketcost} heroin is {MovieDetails.heroin}</h2>
        <button onClick={updateDetails}>Click to change</button>
        </>
    );

}
export default Movie;