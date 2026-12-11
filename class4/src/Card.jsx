// Card.jsx
import React from 'react'

const Card = () => {

  function btnClicked(){
    console.log('Button is Clicked!!!');
  }

  return (
    <div className='h-screen w-full flex justify-center items-center bg-black'>
      <button
      onClick={btnClicked}
      className='m-2 p-[15px_40px] bg-amber-950 text-white text-[16px] border-2 border-white border-solid cursor-pointer active:scale-[0.95]'>click me</button>
    </div>
  )
}

export default Card