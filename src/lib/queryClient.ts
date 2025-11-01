// path: src/lib/queryClient.ts
import { QueryClient } from '@tanstack/vue-query';

/**
 * Vue Query Client Configuration
 * ------------------------------
 * This file configures the global QueryClient for @tanstack/vue-query.
 * It sets default options for all queries and mutations.
 */
export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // Default stale time for queries. Data will be considered fresh for this duration.
      staleTime: 1000 * 60 * 5, // 5 minutes
      // Default garbage collection time. Inactive queries are removed after this duration.
      gcTime: 1000 * 60 * 30, // 30 minutes
      // Default retry behavior for failed queries.
      retry: (failureCount, error: any) => {
        // Do not retry on 404 Not Found or 403 Forbidden errors
        if (error.response?.status === 404 || error.response?.status === 403) {
          return false;
        }
        return failureCount < 3; // Retry up to 2 times (3 total attempts)
      },
    },
    mutations: {
      // By default, mutations (POST, PUT, DELETE) should not be retried automatically
      // to prevent creating duplicate resources or unintended side effects.
      // Retries should be handled explicitly at the component level if needed.
      retry: false,
    },
  },
});
