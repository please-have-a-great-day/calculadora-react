import React from 'react'

export default function Display({value}) {
  return (
    <div id="display">
      {value === undefined || value === null ? value = "0" : value }
      
    </div>
  )
}
