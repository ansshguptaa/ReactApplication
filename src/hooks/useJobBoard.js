/**
 * Custom React hook that manages the full state and logic
 * for fetching and paginating HN job postings.
 *
 * @param {number} pageSize - Number of jobs to load per page (default: 6)
 */

import { useState, useEffect, useCallback, useRef } from 'react';
import { fetchJobIds, fetchJobsByIds } from '../api/hnApi';

const PAGE_SIZE = 6;

export function useJobBoard(pageSize = PAGE_SIZE) {
  const [allIds, setAllIds] = useState([]);           // All job IDs from API
  const [jobs, setJobs] = useState([]);               // Loaded job details
  const [loadedCount, setLoadedCount] = useState(0);  // How many IDs we've fetched details for
  const [initialLoading, setInitialLoading] = useState(true);  // First page loading
  const [loadingMore, setLoadingMore] = useState(false);       // Subsequent page loading
  const [error, setError] = useState(null);           // Error state

  // Track which IDs have already been fetched to prevent duplicates
  const fetchedIds = useRef(new Set());

  /**
   * Load the next batch of jobs using the pre-fetched ID list.
   */
  const loadNextBatch = useCallback(
    async (ids, start) => {
      const nextIds = ids.slice(start, start + pageSize);
      if (nextIds.length === 0) return;

      // Filter out any IDs already fetched (duplicate guard)
      const newIds = nextIds.filter((id) => !fetchedIds.current.has(id));
      if (newIds.length === 0) {
        setLoadedCount((prev) => prev + nextIds.length);
        return;
      }

      const newJobs = await fetchJobsByIds(newIds);
      newIds.forEach((id) => fetchedIds.current.add(id));

      setJobs((prev) => {
        // Final duplicate guard on job objects
        const existingIds = new Set(prev.map((j) => j.id));
        const unique = newJobs.filter((j) => !existingIds.has(j.id));
        return [...prev, ...unique];
      });
      setLoadedCount((prev) => prev + nextIds.length);
    },
    [pageSize]
  );

  /**
   * Initial fetch: get all job IDs, then load the first page.
   */
  const initialFetch = useCallback(async () => {
    setInitialLoading(true);
    setError(null);
    setJobs([]);
    setLoadedCount(0);
    fetchedIds.current = new Set();

    try {
      const ids = await fetchJobIds();
      setAllIds(ids);
      await loadNextBatch(ids, 0);
    } catch (err) {
      setError(err.message || 'Failed to load jobs. Please try again.');
    } finally {
      setInitialLoading(false);
    }
  }, [loadNextBatch]);

  // Run initial fetch on mount
  useEffect(() => {
    initialFetch();
  }, [initialFetch]);

  /**
   * Load the next page of jobs.
   */
  const loadMore = useCallback(async () => {
    if (loadingMore || loadedCount >= allIds.length) return;

    setLoadingMore(true);
    setError(null);

    try {
      await loadNextBatch(allIds, loadedCount);
    } catch (err) {
      setError(err.message || 'Failed to load more jobs. Please try again.');
    } finally {
      setLoadingMore(false);
    }
  }, [loadingMore, loadedCount, allIds, loadNextBatch]);

  const hasMore = loadedCount < allIds.length;
  const totalAvailable = allIds.length;

  return {
    jobs,
    initialLoading,
    loadingMore,
    error,
    hasMore,
    totalAvailable,
    loadMore,
    retry: initialFetch,
  };
}
