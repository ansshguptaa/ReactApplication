/**
 * ErrorBanner Component
 * Displays a styled error message with a retry button.
 */

import React from 'react';

const AlertIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"/>
    <line x1="12" y1="8" x2="12" y2="12"/>
    <line x1="12" y1="16" x2="12.01" y2="16"/>
  </svg>
);

const RefreshIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="23 4 23 10 17 10"/>
    <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/>
  </svg>
);

export default function ErrorBanner({ message, onRetry }) {
  return (
    <div className="error-state" role="alert">
      <div className="error-icon">
        <AlertIcon />
      </div>
      <div className="error-content">
        <p className="error-title">Something went wrong</p>
        <p className="error-message">{message}</p>
        {onRetry && (
          <button className="btn-retry" onClick={onRetry}>
            <RefreshIcon />
            Try again
          </button>
        )}
      </div>
    </div>
  );
}
