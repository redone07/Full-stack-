import React ,{ useState } from 'react'

function Counter() {
  let [count, setCount] = useState(0)

  return (
    <>
  <div> count{count} </div>      
  <button onClick={()=>{setCount(++count)}}>  PLUS </button>  
   <button onClick={()=>{setCount(--count)}}> MINUS </button>  
    </>
  )
}

export default Counter