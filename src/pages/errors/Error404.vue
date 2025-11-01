<!-- path: src/pages/errors/Error404.vue -->
<template>
  <div class="flex flex-col items-center justify-center min-h-screen text-center px-4">
    <n-icon size="96" class="text-blue-500">
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path fill="currentColor" d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0 0 16 9.5A6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5S14 7.01 14 9.5S11.99 14 9.5 14"/></svg>
    </n-icon>
    <h1 class="text-5xl font-bold mt-4">404 Not Found</h1>
    <p class="text-xl mt-2 text-gray-600 dark:text-gray-400">ページが見つかりません。</p>
    <p class="mt-4 max-w-md">お探しのページは存在しないか、移動された可能性があります。URLをご確認の上、再度お試しください。</p>
    <div class="flex gap-4 mt-8">
      <n-button size="large" @click="goBack">前のページへ戻る</n-button>
      <n-button type="primary" size="large" @click="goHome">ダッシュボードへ戻る</n-button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { NButton, NIcon } from 'naive-ui';
import { useRouter } from 'vue-router';
import { useAuthStore } from '@/store/auth';

const router = useRouter();
const auth = useAuthStore();

const goBack = () => {
  router.back();
};

const goHome = () => {
  if (auth.isAuthenticated) {
    router.push({ name: 'Dashboard' });
  } else {
    router.push({ name: 'Login' });
  }
};
</script>
