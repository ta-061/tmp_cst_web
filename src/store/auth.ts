// path: src/store/auth.ts
import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import type { User } from '@/types/user';
import router from '@/router';

// In a real application, the token would be stored securely,
// likely in a HttpOnly cookie managed by the backend.
// For this template, we'll simulate it in localStorage for persistence.
const FAKE_AUTH_TOKEN = 'fake-auth-token';

export const useAuthStore = defineStore('auth', () => {
  const user = ref<User | null>(null);
  const isLoading = ref(false);
  const error = ref<string | null>(null);

  // Check for a "token" in localStorage to simulate a persistent session
  // This would be replaced by a check to a backend endpoint like /api/v1/me
  // to verify the session cookie and fetch user data.
  const token = localStorage.getItem(FAKE_AUTH_TOKEN);
  if (token) {
    user.value = {
      id: 'user-123',
      name: '山田 太郎',
      email: 'taro.yamada@university.ac.jp',
      role: 'admin', // Role for RBAC
    };
  }

  const isAuthenticated = computed(() => !!user.value);

  /**
   * Simulates the OAuth callback flow.
   * In a real app, this would exchange an auth code for a session token.
   */
  async function handleLoginCallback() {
    isLoading.value = true;
    error.value = null;
    try {
      // Simulate API call to exchange code for a token
      await new Promise(resolve => setTimeout(resolve, 1000));

      // On success, set user data and store the "token"
      user.value = {
        id: 'user-123',
        name: '山田 太郎',
        email: 'taro.yamada@university.ac.jp',
        role: 'admin',
      };
      localStorage.setItem(FAKE_AUTH_TOKEN, 'authenticated');

      const redirectPath = router.currentRoute.value.query.redirect as string || '/dashboard';
      router.push(redirectPath);

    } catch (e) {
      error.value = 'Login failed. Please try again.';
      // TODO(error-handling): Log the actual error
      router.push('/login');
    } finally {
      isLoading.value = false;
    }
  }

  /**
   * Logs the user out.
   */
  function logout() {
    user.value = null;
    localStorage.removeItem(FAKE_AUTH_TOKEN);
    router.push('/login');
  }

  return {
    user,
    isLoading,
    error,
    isAuthenticated,
    handleLoginCallback,
    logout,
  };
});
