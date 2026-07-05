import { useState } from "react";
import "./Number.css";

function Number()
{
    const[num,setnumber]=useState(0)

    function random(){
        let random=Math.floor(Math.random()*100)+1;
        setnumber(random)
    }

    return(
        <>
    
        <div className="container">
            <h1>Random Number Generator</h1>
            {num === 0?(
                <p className="message">No number generated yet</p>
            ):(
                <h2 className="number">{num}</h2>
            )}
            <button onClick={random}>Generate Random Number</button>
        </div>
        </>
    )
}
export default Number