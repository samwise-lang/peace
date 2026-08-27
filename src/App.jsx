import React, {useState} from 'react'
import {Plus, Minus} from 'lucide-react'

const App = () => {
  const [count, setCount] = useState(0)
  const add = () => {
    setCount(count + 1)
  }
  const minus = () => {
    setCount((currentCount) => Math.max(0, currentCount - 1))
  }
  const reset = () => {
    setCount(0)
  }
  return (
    <div>
      <p>{count}</p>
      <button onClick={add}>
        <Plus />
      </button>
      <button onClick={minus} disabled={count === 0}>
        <Minus />
      </button>
      <button onClick={reset}>Reset</button>
    </div>
  )
}

export default App

