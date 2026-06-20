/**
 * App — Hacker News Jobs Board
 * Root component that orchestrates layout, data fetching via
 * useJobBoard hook, and renders all sub-components.
 */

import React from 'react';
import { useJobBoard } from './hooks/useJobBoard';
import JobCard from './components/JobCard';
import { SkeletonList } from './components/SkeletonCard';
import ErrorBanner from './components/ErrorBanner';

// ============================================================
// Header Component
// ============================================================
function SiteHeader() {
  return (
    <header className="site-header">
      <div className="header-inner">
        <div className="header-logo" aria-hidden="true">Y</div>
        <span className="header-title">Hacker News</span>
        <span className="header-divider" aria-hidden="true">|</span>
        <span className="header-subtitle">Jobs Board</span>
      </div>
    </header>
  );
}

// ============================================================
// Page Hero Component
// ============================================================
function PageHero() {
  return (
    <section className="page-hero">
      <div className="page-hero-badge" aria-label="Live job listings">
        Live Listings
      </div>
      <h1 className="page-hero-heading">Hacker News Jobs Board</h1>
      <p className="page-hero-sub">
        The latest job postings from top startups and YC-backed companies.
      </p>
    </section>
  );
}

// ============================================================
// Stats Bar Component
// ============================================================
function StatsBar({ showing, total }) {
  if (total === 0) return null;
  return (
    <div className="stats-bar" aria-live="polite" aria-atomic="true">
      <p className="stats-count">
        Showing <strong>{showing}</strong> of <strong>{total}</strong> jobs
      </p>
      <span className="stats-source">
        <span className="stats-dot" aria-hidden="true" />
        Via Hacker News API
      </span>
    </div>
  );
}

// ============================================================
// Load More Button Component
// ============================================================
function LoadMoreButton({ onClick, isLoading, hasMore, showing, total }) {
  if (!hasMore) {
    return (
      <div className="all-loaded-msg" aria-live="polite">
        <div className="all-loaded-icon" aria-hidden="true">🎉</div>
        <p className="all-loaded-text">
          All {total} jobs have been loaded!
        </p>
      </div>
    );
  }

  const remaining = total - showing;

  return (
    <div className="load-more-section">
      <button
        id="load-more-btn"
        className="btn-load-more"
        onClick={onClick}
        disabled={isLoading}
        aria-busy={isLoading}
        aria-label={isLoading ? 'Loading more jobs…' : `Load more jobs (${remaining} remaining)`}
      >
        {isLoading && <span className="btn-spinner" aria-hidden="true" />}
        {isLoading ? 'Loading…' : 'Load More Jobs'}
      </button>
      {!isLoading && (
        <p className="load-more-hint">
          {remaining} more job{remaining !== 1 ? 's' : ''} available
        </p>
      )}
    </div>
  );
}

// ============================================================
// Main App Component
// ============================================================
export default function App() {
  const {
    jobs,
    initialLoading,
    loadingMore,
    error,
    hasMore,
    totalAvailable,
    loadMore,
    retry,
  } = useJobBoard(6);

  return (
    <div className="app-wrapper">
      <SiteHeader />

      <main className="main-content" id="main-content">
        <PageHero />

        {/* Initial loading state */}
        {initialLoading && (
          <div className="loading-state" aria-label="Loading jobs">
            <div className="loading-spinner-lg" aria-hidden="true" />
            <p className="loading-text">
              Loading<span aria-hidden="true">...</span>
            </p>
            <SkeletonList count={6} />
          </div>
        )}

        {/* Error state */}
        {!initialLoading && error && jobs.length === 0 && (
          <ErrorBanner message={error} onRetry={retry} />
        )}

        {/* Job listing */}
        {!initialLoading && jobs.length > 0 && (
          <>
            <StatsBar showing={jobs.length} total={totalAvailable} />

            <section aria-label="Job listings">
              <ul className="jobs-list" role="list">
                {jobs.map((job, idx) => (
                  <li key={job.id} role="listitem" style={{ listStyle: 'none' }}>
                    <JobCard job={job} index={idx} />
                  </li>
                ))}
              </ul>
            </section>

            {/* Non-fatal load-more error */}
            {error && (
              <ErrorBanner
                message={error}
                onRetry={loadMore}
              />
            )}

            {/* Load More / skeleton while loading more */}
            {loadingMore && (
              <div className="jobs-list" style={{ marginTop: '0.85rem' }}>
                <SkeletonList count={6} />
              </div>
            )}

            <LoadMoreButton
              onClick={loadMore}
              isLoading={loadingMore}
              hasMore={hasMore}
              showing={jobs.length}
              total={totalAvailable}
            />
          </>
        )}
      </main>

      <footer className="site-footer">
        <p className="footer-text">
          Data sourced from the{' '}
          <a
            href="https://github.com/HackerNews/API"
            target="_blank"
            rel="noopener noreferrer"
          >
            Hacker News API
          </a>
          . Built with React + Vite.
        </p>
      </footer>
    </div>
  );
}
