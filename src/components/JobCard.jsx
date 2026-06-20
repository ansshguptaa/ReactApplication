/**
 * JobCard Component
 * Renders a single job posting with title, author, and date.
 * If the job has a URL, the title becomes a clickable link.
 */

import React from 'react';

// SVG Icons
const UserIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
    <circle cx="12" cy="7" r="4"/>
  </svg>
);

const ClockIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"/>
    <polyline points="12 6 12 12 16 14"/>
  </svg>
);

const LinkIcon = () => (
  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
    <polyline points="15 3 21 3 21 9"/>
    <line x1="10" y1="14" x2="21" y2="3"/>
  </svg>
);

export default function JobCard({ job, index }) {
  const { title, by, time, url } = job;

  const formattedDate = time
    ? new Date(time * 1000).toLocaleString()
    : 'Date unknown';

  return (
    <article className="job-card" style={{ animationDelay: `${index * 55}ms` }}>
      {/* Card index number */}
      <span className="job-card-number">#{index + 1}</span>

      {/* Title */}
      <h2 className="job-card-title">
        {url ? (
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            title={title}
          >
            {title}
          </a>
        ) : (
          <span>{title}</span>
        )}
      </h2>

      {/* Meta: author + date */}
      <div className="job-card-meta">
        <span className="meta-icon">
          <UserIcon />
          By&nbsp;<strong>{by || 'Unknown'}</strong>
        </span>
        <span className="meta-separator">•</span>
        <span className="meta-icon">
          <ClockIcon />
          {formattedDate}
        </span>
      </div>

      {/* Apply link badge */}
      {url && (
        <div>
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="job-link-badge"
          >
            <LinkIcon />
            Apply / View Posting
          </a>
        </div>
      )}
    </article>
  );
}
