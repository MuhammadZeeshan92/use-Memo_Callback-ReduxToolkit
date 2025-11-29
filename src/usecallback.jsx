import React from 'react'
import {useCallback} from 'react'

const Usecallback = () => {
    console.log('parent')

    const hello = useCallback(()=>{
        console.log('hello called')
    },[])
  return (
    <div>
            <Child func={hello} />
    </div>
  )
}

export const Child = React.memo(({func})=>{
    console.log('child')
    
    return(
        <>
        <p>hello</p>
        <button onClick={func}>
            click me from child
        </button>
        </>
    );
})

export default Usecallback