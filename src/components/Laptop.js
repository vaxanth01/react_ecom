function Laptop(props){

    // const{Laptop_name,price} = props
    const {laptopinfo} = props
    const{brand,price,color} = laptopinfo
    var text_content = `this is a ${brand} and price is ${price} laptop color is ${color}`
    var door_is_open = false;

   

    return (
        <>
        
        <h1>{text_content}</h1>
        {  door_is_open ? 
            <h1>door is open</h1>:<h1>door is closed</h1>
        }
        </>
    )
}

export default Laptop;