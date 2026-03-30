import React from 'react'

function Button(props) {
  return (
    <button 
            className="w-full bg-blue-600 text-white py-2 rounded-lg font-bold flex items-center justify-center gap-2 hover:bg-blue-800"
            >
            <span>{props.prop}</span>
    </button>
  )
}

export default Button