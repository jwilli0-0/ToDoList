import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import ToDoParent from './components/ToDoParent'
import Counter2 from './components/Counter2'
import Counter3 from './components/Counter3'
import 'bootstrap/dist/css/bootstrap.min.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.jsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
      <ToDoParent></ToDoParent>
      <Counter2></Counter2>
    </>
  )
}

// @everyone default branch is main git config --global init.defaultBranch main
export default App
