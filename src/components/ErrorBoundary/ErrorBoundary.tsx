import type { ReactNode } from 'react'
import { Component } from 'react'

interface ErrorBoundaryProps {
  fallback: ReactNode
  onError?: (error: Error) => void
  onReset?: () => void
  children: ReactNode
}

interface ErrorBoundaryState {
  hasError: boolean
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = {
    hasError: false,
  }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidCatch(error: Error) {
    this.props.onError?.(error)
  }

  handleReset = () => {
    this.setState({ hasError: false })
    this.props.onReset?.()
  }

  render() {
    if (this.state.hasError) {
      return (
        <div>
          {this.props.fallback}
          {this.props.onReset ? (
            <div className="mt-3">
              <button
                type="button"
                className="rounded-md border border-gray-200 px-3 py-1 text-xs text-gray-700"
                onClick={this.handleReset}
              >
                Retry
              </button>
            </div>
          ) : null}
        </div>
      )
    }

    return this.props.children
  }
}
