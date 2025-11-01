<!-- path: src/pages/login/LoginPage.vue -->
<template>
  <div class="flex items-center justify-center min-h-screen bg-gray-100 dark:bg-gray-900">
    <div class="w-full max-w-md p-8 space-y-8 bg-white dark:bg-gray-800 rounded-xl shadow-md">
      <div class="text-center">
        <h1 class="text-3xl font-bold text-gray-900 dark:text-white">管理者ログイン</h1>
        <p class="mt-2 text-gray-600 dark:text-gray-400">大学公式サイト 管理者パネル</p>
      </div>
      <div v-if="auth.error" class="p-4 text-sm text-red-700 bg-red-100 rounded-lg dark:bg-red-200 dark:text-red-800" role="alert">
        {{ auth.error }}
      </div>
      <n-button
        type="primary"
        size="large"
        block
        @click="handleLogin"
        :loading="auth.isLoading"
      >
        Hosted UIでログイン
      </n-button>
      <p class="text-xs text-center text-gray-500">
        ボタンをクリックすると、模擬認証ページにリダイレクトします。
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { NButton } from 'naive-ui';
import { useAuthStore } from '@/store/auth';
import { useRouter, useRoute } from 'vue-router';

const auth = useAuthStore();
const router = useRouter();
const route = useRoute();

const handleLogin = () => {
  // In a real OAuth flow, this would redirect to the identity provider.
  // window.location.href = `https://auth.university.ac.jp/login?client_id=...&redirect_uri=${window.location.origin}/admin/callback`;

  // For our simulation, we just navigate directly to the callback page.
  const redirect = route.query.redirect as string | undefined;
  router.push({ name: 'Callback', query: { redirect } });
};
</script>
