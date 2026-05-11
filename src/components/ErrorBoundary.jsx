import { Component } from 'react'

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false }
  }
  static getDerivedStateFromError() { return { hasError: true } }
  render() {
    if (this.state.hasError) {
      return this.props.fallback || <div className="p-4 text-sm" style={{ color: 'var(--text-muted)' }}>Chart unavailable</div>
    }
    return this.props.children
  }
}
