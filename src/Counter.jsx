import { useState } from 'react'
import './App.css'

export default function Counter() {
  const [count, setCount] = useState(0)

  return (
    <div style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
      }}
      >
          Count is {count}

        <button className="plus"
                onClick={() => setCount((count) => count + 1)}
                style={{ width: '100px', padding: '8px' }}
          >
              +1
          </button>

          <button className="minus"
                  onClick={() => setCount((count) => count - 1)}
                  style={{ width: '100px', padding: '8px' }}
          >
              -1
          </button>

          <button className="reset"
                  onClick={() => setCount(0)}
                  style={{ width: '100px', padding: '8px' }}
          >
              Reset
          </button>
    </div>
  )
}
