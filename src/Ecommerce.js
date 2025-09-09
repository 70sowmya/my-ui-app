import { useState } from "react";
import Product from "./Product";
function Ecommerce()
{
    const[item,setItem]= useState([]);
    const[catg,setCatg]=useState(" ");
    const[name,setName]=useState(" ");
    const[price,setPrice]=useState(0);
    var showProduct=()=>
    {
    setName(document.getElementById("get1").value);
            setItem(Product)
    }
    var showcategorydetails=()=>
    {
    setCatg(document.getElementById("get2").value);
            setItem(Product)
    }
    var showpricedetails=()=>
    {
    setPrice(document.getElementById("get3").value);
            setItem(Product)
    }
    return(
        <>
Enter product name:
<input type="text" placeholder="enter pname" id="get1"></input>
    <button onClick={showProduct}>DisplayProducts</button>
    {
    item.filter((p)=>{return p.pname == (name)})   
    .map((p)=>{return <h2>
    {p.pname},
    {p.pcatg},
    {p.pprice}
</h2>
 })
 }
 Enter product category:
<input type="text" placeholder="enter category" id="get2"></input>
 <button onClick={showcategorydetails}>DisplayProducts</button>
    {
    item.filter((p)=>{return p.pcatg == (catg)})   
    .map((p)=>{return <h2>
    {p.pname},
    {p.pcatg},
    {p.pprice}
</h2>
 })
 }
 Enter product price:
<input type="text" placeholder="enter price" id="get3"></input>
 <button onClick={showpricedetails}>DisplayProducts</button>
    {
    item.filter((p)=>{return p.pprice == (price)})   
    .map((p)=>{return <h2>
    {p.pname},
    {p.pcatg},
    {p.pprice}
</h2>
 })
 }
  </>
)
}
export default Ecommerce;