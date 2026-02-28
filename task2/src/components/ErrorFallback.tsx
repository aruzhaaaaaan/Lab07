import React from 'react'

interface Props {
  resetError?: () => void
  message?: string
}

export default function ErrorFallback({ resetError, message = 'Произошла ошибка.' }: Props) {
  return (
    <div style={{ padding: '1rem', textAlign: 'center' }}>
      <p>{message}</p>
      <button onClick={resetError}>Try again</button>
    </div>
  )
}
