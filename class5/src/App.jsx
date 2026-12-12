import React,{useState} from 'react'

const App = () => {
  const arr = ['sarthak','Ashu','Ajay', "ankit","hitesh"]
   let [num, setNum] = useState(0)
  return (
    <div>
      <h1>{arr[num]}</h1>
      <button onClick={()=>{
        if(num<= arr.length){

          setNum(num++)
        }
      }}>Change User</button>
    </div>
  )
}

export default App