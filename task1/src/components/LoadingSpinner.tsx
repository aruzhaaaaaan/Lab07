import React from 'react'

export default function LoadingSpinner() {
  return (
    <div style={{ textAlign: 'center', padding: '2rem' }}>
      <div className="spinner" aria-hidden="true"></div>
      <p>Loading page...</p>
    </div>
  )
}
