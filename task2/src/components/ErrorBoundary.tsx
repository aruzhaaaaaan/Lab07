import React, { ReactNode, ReactElement } from 'react'

interface Props {
  children: ReactNode
  fallback: ReactNode
}

interface State {
  hasError: boolean
  error?: Error
}

export default class ErrorBoundary extends React.Component<Props, State> {
  constructor(props: Props) {
    super(props)
    this.state = { hasError: false }
    this.resetError = this.resetError.bind(this)
  }

  static getDerivedStateFromError(): State {
    return { hasError: true }
  }

  componentDidCatch(error: Error) {
    this.setState({ error })
  }

  resetError() {
    this.setState({ hasError: false, error: undefined })
  }

  render() {
    if (this.state.hasError) {
      const { fallback } = this.props
      if (React.isValidElement(fallback)) {
        return React.cloneElement(fallback as ReactElement, { resetError: this.resetError })
      }
      return fallback
    }
    return this.props.children
  }
}
