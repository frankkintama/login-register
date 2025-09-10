import { useState } from 'react'
import './App.css'
import Login from './components/Login'
import Register from './components/Registration'

function App() {
  const [isRegistering, setIsRegistering] = useState(false)

  return (
    <div className='App'>
      {isRegistering ? <Register></Register>:<Login></Login>}

      <button onClick={() => setIsRegistering(!isRegistering)} 
      style={{marginTop:'1rem'}}>
        {isRegistering ? 'Already have an account?' : 'New here? Register'}
      </button>
    </div>    
  )
}

export default App
