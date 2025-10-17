import React from "react";
import { useState } from "react";
import "../styles/Calculator.css";
import Display from "./Display";
import ButtonPanel from "./ButtonPanel";

export default function Calculator() {
    const [value, setValue] = useState("0");
    const [operator, setOperator] = useState(null)
    const [clear, setClear] = useState(false)

    function operatorOnClick (operator) {
        return
    }
    function clears() {
        setValue("0")
    }

    function handleNumberClick (number){
        let prevNumber = null;
        let operationProcess = false;
        if (typeof number === "number"){
              setValue(prevValue => (prevValue === "0" ? String(number) : String(prevValue+number)))
        }
           

    if (typeof number === "string") {
        if (number === "C") {
            setValue("0")
        }

        if (number==="."){
            setValue(prev => (prev.includes(".") ? String(prev) : String(prev+number)))

        };

        if (number === "+") {
        
                 setValue(prev => (prev))
                
            
        

        }
            } 
           
    }
  
        

    

    return (
        <div className="calc-container">
            <div id="title"> <h1>SuperCalculator</h1></div>
            

            <Display value={value}/>
            <ButtonPanel onNumberClick={handleNumberClick}/>

        </div>

    )
}