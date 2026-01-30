import { useState } from "react";
import "./RandomNumberGenerator.css";
const RandomNumberGenerator = () => {
    const[randomNumber,setRandomNumber]=useState(0)
    const handleGenerateBtn = () => {
        console.log("Generate Button Clicked")
        const randomNumr=Math.floor(Math.random() * 100)
        setRandomNumber(randomNumr)
    }
    return (
        <div className="full-container">
            <div>
                <h1>Random Number</h1>
                <p>Generate a random number in the range of 0 to 100</p>
                <button type="button" onClick={handleGenerateBtn}>Generate</button>
                <h1>{randomNumber}</h1>
            </div>
        </div>
    )
}

export default RandomNumberGenerator;