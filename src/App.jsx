import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [time, setTime] = useState(new Date().toLocaleString())

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(new Date().toLocaleString())
    }, 1000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div style={{
      fontFamily: 'Arial',
      textAlign: 'center',
      marginTop: '100px'
    }}>
      <h1>🚀 AWS Amplify Lab App</h1>
      <p>This app is deployed using:</p>
      <h3>AWS Amplify + CloudFront</h3>
      <hr />
      <p><strong>Current Time:</strong></p>
      <h2>{time}</h2>
      <p style={{ marginTop: "40px", color: "gray" }}>
        Environment: Production Build
      </p>
    </div>
  )
}

export default App
