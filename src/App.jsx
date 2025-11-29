import React from 'react'
import { useState, useMemo } from 'react'
import Usecallback from './usecallback'
import Counter from './features/Counter'

const App = () => {
  // const [number, setNumber] = useState(0)
  // const [count, setCount] = useState(0)

  const [number1, setNumber1] = useState(0)
  const [count1, setCount1] = useState(0)



  // function slowFunction(num){
  //   console.log('Calling Slow Function')
  //   for(let i=0;i<=1000000000;i++){}
  //   return num*2
  // }

    function slowFunction(num){
    console.log('Calling Slow Function')
    for(let i=0;i<=1000000000;i++){}
    return num*2
  }

  // const result = slowFunction(number)

  // const result1 = useMemo(()=>slowFunction(number1),[number1])

  // return (
  //   <div>
  //     <h3>Without useMemo</h3>
  //     <input type="number" value={number} onChange={(e)=>setNumber(e.target.value)} />
  //     <p>Result: {result}</p>

  //     <button onClick={()=>{
  //       setCount(count+1)
  //     }}>Re-render ({count})</button>
  //   </div>
  // )

  return (
    <div>
      {/* <Usecallback /> */}
      {/* <h3>With useMemo</h3>
      <input type="number" value={number1} onChange={(e)=>setNumber1(e.target.value)} />
      <p>Result: {result1}</p>
      <button onClick={()=>setCount1(count1+1)}>Re-render ({cCount1})</button> */}
      <Counter />
    </div>
  )
}

export default App