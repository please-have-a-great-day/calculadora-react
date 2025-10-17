import React from 'react'
import Button from './Button'



const buttonButtons = [
  ["C", "+/-", "%", "/"],
  [7,8,9, "*"],
  [4,5,6, "+"],
  [1,2,3, "-"],
  [0, ".", "="]
]

export default function ButtonPanel({setValue, setOperator, onNumberClick}) {
  return (
    <div id="button-panel" > 
    <div id="row4" className="rows">
     {buttonButtons[0].map((el, i) => <Button key={i} number={el} name={""}  onClick={onNumberClick}  /> )}
    </div>
    
    <div id="row3" className="rows">
      {buttonButtons[1].map((el, i) => <Button key={i} number={el} name={""} onClick={onNumberClick}/> )}


    </div>
    <div id="row2" className="rows">
      {buttonButtons[2].map((el, i) => <Button key={i} number={el} name={""} onClick={onNumberClick} /> )}

    

    </div>
    <div id="row1" className="rows">
      {buttonButtons[3].map((el, i) => <Button key={i} number={el} name={""}  onClick={onNumberClick} /> )}
    </div>
       <div id="row0" className="rows">
      {buttonButtons[4].map((el, i) => <Button key={i} number={el} name={""} onClick={onNumberClick}  /> )}
    </div>
    
    </div>
  )
}



/* export default function ButtonPanel() {
  return (
    <div id="button-panel"> 
    <div id="row1">
{buttons.map((el, i) => i < 3 ?  <Button key={i} number= {el} name={"row1"}/> : null)}
    </div>

    <div id="row2">
{buttons.map((el, i) => i > 2 && i < 6 ?  <Button key={i} number= {el} name={"row2"}/> : null)}
    </div>
      
    <div id="row3">
{buttons.map((el, i) => i > 5 && i < 10 ?  <Button key={i} number= {el} name={"row3"}/> : null)}
    </div>
       
    
    </div>
  )
}
 */