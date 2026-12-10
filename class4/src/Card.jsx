// Card.jsx
import React from 'react'

const Card = ({n,a}) => {
  return (
    <div className='bg-white border-2 border-red-500 m-2 rounded-2xl w-25 py-5 px-10  flex justify-center items-center'>
      <h1 className='text-2xl font-semibold flex'>{n} , {a}</h1>
    </div>
  )
}

export default Card