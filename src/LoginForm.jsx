import { useState } from 'react'
import './App.css'

export default function LoginForm() {
  const [show, setShow] = useState(false);
  const [logged, setLogged] = useState(false);

  return (
      <div style={{ padding: '20px',
                    textAlign: 'center'
            }}
      >
      <p>Status: {logged ? 'Zalogowany' : 'Wylogowany'}</p>
      
      <input type={show ? 'text' : 'password'} placeholder="Hasło" />
      <button onClick={() => setShow(!show)}>{show ? 'Ukryj' : 'Pokaż'}</button>
      
          <button onClick={() => setLogged(!logged)}>
        {logged ? 'Wyloguj' : 'Zaloguj'}
      </button>
    </div>
  )
}
