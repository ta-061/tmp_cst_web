<!-- path: src/pages/login/CallbackPage.vue -->
<template>
  <div class="flex flex-col items-center justify-center min-h-screen bg-gray-100 dark:bg-gray-900">
    <n-spin size="large" />
    <p class="mt-4 text-gray-700 dark:text-gray-300">認証処理中...</p>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue';
import { NSpin } from 'naive-ui';
import { useAuthStore } from '@/store/auth';

const auth = useAuthStore();

onMounted(() => {
  // In a real app, you would get the 'code' from the URL query params
  // and send it to your backend to exchange for a token.
  // const code = new URLSearchParams(window.location.search).get('code');

  // Here, we just call the simulated callback handler.
  auth.handleLoginCallback();
});
</script>
