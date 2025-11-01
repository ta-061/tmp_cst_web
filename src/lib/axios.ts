// path: src/lib/axios.ts
import axios from 'axios';
import router from '@/router';

// In a real application, the baseURL should be loaded from environment variables
// to differentiate between development, staging, and production environments.
// Example: const baseURL = import.meta.env.VITE_API_BASE_URL;
const baseURL = '/api/v1'; // Using a relative URL for mock API

const apiClient = axios.create({
  baseURL,
  withCredentials: true, // Crucial for sending cookies (e.g., session tokens)
  headers: {
    'Content-Type': 'application/json',
    'X-Requested-With': 'XMLHttpRequest', // Helps identify AJAX requests on the server
  },
});

/**
 * Axios Response Interceptor
 * --------------------------
 * This interceptor handles global API responses.
 * It's particularly useful for managing authentication errors in one place.
 */
apiClient.interceptors.response.use(
  (response) => {
    // Any status code that lie within the range of 2xx cause this function to trigger
    return response;
  },
  (error) => {
    // Any status codes that falls outside the range of 2xx cause this function to trigger
    if (error.response) {
      const { status } = error.response;

      // TODO(security): Add a mechanism to prevent infinite redirect loops.

      if (status === 401) {
        // Unauthorized: The user is not logged in or their session has expired.
        // Redirect them to the login page.
        // Clearing any client-side auth state is handled by the router guard
        // or the login page itself.
        console.error('API request returned 401 Unauthorized.');
        router.push({ name: 'Login', query: { redirect: router.currentRoute.value.fullPath } });
      } else if (status === 403) {
        // Forbidden: The user is authenticated but does not have permission
        // to access the requested resource.
        console.error('API request returned 403 Forbidden.');
        router.push({ name: 'Error403' });
      }
    }

    // TODO(error-handling): Implement a global notification system to inform
    // the user about non-critical API errors.

    // Do not retry failed requests automatically for mutations (POST, PUT, DELETE)
    // as this can lead to unintended side effects (e.g., duplicate creations).
    // For GET requests, vue-query handles retries gracefully.
    return Promise.reject(error);
  }
);

export default apiClient;
