import React, { useState } from 'react'

const App = () => {
  
  const [num, setNum] = useState(0)
  console.log(num)

  return (
    
    <div style={{display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh',
        width: '100%',}}>
      <button style={{backgroundColor: 'lightblue', color: 'blue'}}  
      onClick={() => setNum(num-1)}
      >-</button>
      <h1>count: {num}</h1>
      <button style={{backgroundColor: 'lightblue', color: 'blue'}} 
      onClick={() => setNum(num+1)}
      >+</button>
    </div>
    
  )
}

export default App
