import { Component } from 'react';
import { Link } from 'react-router-dom';

function Fallback({ error, resetErrorBoundary }) {
  const handleRestart = () => {
    resetErrorBoundary();
  };

  return (
    <div
      className="max-w-md p-6 rounded-md border"
      style={{
        background: '#2F3850',
        borderColor: 'rgba(245,91,91,0.3)',
        borderRadius: 6,
      }}
    >
      <h2 className="text-base font-semibold mb-2" style={{ color: '#F05B5B' }}>
        Something went wrong
      </h2>
      <p className="text-sm mb-4" style={{ color: '#AAB3C5' }}>
        {error?.message || 'An unexpected error occurred.'}
      </p>
      <Link
        to="/bridge/disclosure"
        onClick={handleRestart}
        className="block w-full font-semibold text-sm rounded-md py-2.5 transition-all text-center"
        style={{ background: '#88BF40', color: '#fff' }}
      >
        Restart Bridge Flow
      </Link>
    </div>
  );
}

export class BridgeErrorBoundary extends Component {
  state = { error: null };

  static getDerivedStateFromError(error) {
    return { error };
  }

  componentDidCatch(error, info) {
    if (import.meta.env.DEV) {
      console.error('[BridgeErrorBoundary]', error, info);
    }
  }

  reset = () => this.setState({ error: null });

  render() {
    if (this.state.error) {
      return (
        <div className="flex items-center justify-center min-h-[200px] p-6">
          <Fallback error={this.state.error} resetErrorBoundary={this.reset} />
        </div>
      );
    }
    return this.props.children;
  }
}
