import React from "react";

class Apple extends React.Component{

    render(props){
        const {appleinfo} = this.props;
        const {type,color} =  appleinfo
        return(
            <>
            <h1>this apple is {type} and color is {color}</h1>
            </>
        )
    }
}

export default Apple;