import React, { useState } from 'react'

export default function Dashboard() {
  const [crash, setCrash] = useState(false)
  if (crash) {
    throw new Error('Simulated error in Dashboard')
  }

  return (
    <div>
      <h1>Dashboard</h1>
      <p>Dashboard loaded lazily. Click the button to simulate an error.</p>
      <button onClick={() => setCrash(true)}>Crash component</button>
    </div>
  )
}
