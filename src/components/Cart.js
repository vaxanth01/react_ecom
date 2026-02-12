import About from "./About";
import Apple from "./Apple";
import Laptop from "./Laptop";
function Cart(){
  // const Laptop_name = "hp vitrus"
  // const price = 30000
   const laptopinfo = {brand:"hp pavilion",price:40000,color:"red"}
  // const laptopinfo = {}
  //  const appleinfo = {} 
   const appleinfo = {type:"ooty",color:"red"} 
  const lap_no = [2,4,6,78,5,7];
  const couple_name = ["vasanth kowsi", "kalai nandhini" , "naveen kavina"]
  var laplist = [{brand : "hp",color:"blue",price:60},{brand : "dell",color:"white",price:60},{brand : "lenevo",color:"red",price:60}]
  return (

    <>
    <h1>welcome to cart you are in now cart page</h1>
      <ol>
        {couple_name.map((e,index)=><p key={index}>{e}</p>)}
      </ol>
      <About/>
      {
        appleinfo.type === undefined && appleinfo.color === undefined ? null:
      <Apple appleinfo={appleinfo}/>
      }
      {/* <Laptop Laptop_name={Laptop_name}  price = {price} /> */}

      {
        laptopinfo.brand !== undefined && laptopinfo.color !==undefined && laptopinfo.price!==undefined ? 
       <Laptop laptopinfo={laptopinfo}/>:null
      }

      <ul>
        {laplist.map((laptopinfo)=><li key={laptopinfo.brand}><Laptop laptopinfo={laptopinfo}/></li>)}
      </ul>
      <ul>
        {lap_no.map((e,index)=> <p key={index}>{e+3}</p>)}
      </ul>
    </>
  )
}

export default Cart;