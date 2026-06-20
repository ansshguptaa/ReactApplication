// Hacker News API base URL
const BASE_URL = 'https://hacker-news.firebaseio.com/v0';

/**
 * Fetch all job story IDs from the HN jobs endpoint.
 * @returns {Promise<number[]>} Array of job IDs
 */
export async function fetchJobIds() {
  const response = await fetch(`${BASE_URL}/jobstories.json`);
  if (!response.ok) {
    throw new Error(`Failed to fetch job IDs (HTTP ${response.status})`);
  }
  const data = await response.json();
  if (!Array.isArray(data)) {
    throw new Error('Unexpected response format from HN API');
  }
  return data;
}

/**
 * Fetch details for a single HN item by ID.
 * @param {number} id - The HN item ID
 * @returns {Promise<Object>} Job item object
 */
export async function fetchJobById(id) {
  const response = await fetch(`${BASE_URL}/item/${id}.json`);
  if (!response.ok) {
    throw new Error(`Failed to fetch job ${id} (HTTP ${response.status})`);
  }
  const data = await response.json();
  return data;
}

/**
 * Fetch multiple job items concurrently.
 * Filters out null/undefined results gracefully.
 * @param {number[]} ids - Array of job IDs
 * @returns {Promise<Object[]>} Array of job objects
 */
export async function fetchJobsByIds(ids) {
  const results = await Promise.allSettled(ids.map((id) => fetchJobById(id)));
  return results
    .filter((r) => r.status === 'fulfilled' && r.value != null)
    .map((r) => r.value);
}
