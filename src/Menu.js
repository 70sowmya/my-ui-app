function Menu()
{
    const mystyle={color:"red",
                 background:"lightblue",
                 padding:"20px",
                 border:"5px solid red"}
                 return (
                    <div>
                        <p style={mystyle}>This is example of internal css</p>
                        <p> we also have embedded & External CSS</p>
                        <p style={mystyle}>we have global css</p>
                    </div>
                 );
    }
  export default Menu;