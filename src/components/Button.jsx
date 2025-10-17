import React from 'react'

export default function Button({number, id, setValue, name, onClick}) {
  
 
  return (
    
    <>
      <button
        className="button-style "
        type="button"
        id={id}
        onClick={ ()=> onClick(number) }>
        {number}{name}
      </button>

    </>)

}
