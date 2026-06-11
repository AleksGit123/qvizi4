import Rect, { useEffect, useState } from "react";


export default function Card(){
    useEffect( () => {
        return () =>{
            console.log("card has been deleted")
        }
    })
    return(
        <div style={{border:'2px solid red'}}>
            <h2>Card Title</h2>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing.</p>
        </div>
    )
}