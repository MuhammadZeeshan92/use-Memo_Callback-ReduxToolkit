import React ,{useState} from 'react'
import { decrement, increment, incrementByAmount } from './CounterSlice'
import { useDispatch, useSelector } from 'react-redux'
const Counter = () => {
    const [value, setValue] = useState();
    const count = useSelector((state)=>state.counter.value)
    const dispatch = useDispatch()
    return (
        <div>
            <div>
                <button onClick={() => dispatch(increment())}>Increment</button>
                <span>{count}</span>
                <button onClick={() => dispatch(decrement())}>Decrement</button>
            </div>
            <div>
                <button onClick={() => dispatch(incrementByAmount(5))}>By Amount</button>
            </div>

        </div>
    )
}

export default Counter