/**
 * SkeletonCard Component
 * Displays an animated shimmer placeholder while job data is loading.
 */

import React from 'react';

export default function SkeletonCard() {
  return (
    <div className="skeleton-card" aria-hidden="true">
      <div className="skeleton-line skeleton-title" />
      <div className="skeleton-line skeleton-title-short" />
      <div className="skeleton-line skeleton-meta" />
    </div>
  );
}

/**
 * SkeletonList renders N skeleton cards.
 */
export function SkeletonList({ count = 6 }) {
  return (
    <div className="jobs-list">
      {Array.from({ length: count }, (_, i) => (
        <SkeletonCard key={i} />
      ))}
    </div>
  );
}
