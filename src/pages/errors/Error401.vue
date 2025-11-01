<!-- path: src/pages/errors/Error401.vue -->
<template>
  <div class="flex flex-col items-center justify-center min-h-screen text-center px-4">
    <n-icon size="96" class="text-red-500">
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path fill="currentColor" d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10s10-4.48 10-10S17.52 2 12 2m0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8s8 3.59 8 8s-3.59 8-8 8m-1-4h2v2h-2zm0-8h2v6h-2z"/></svg>
    </n-icon>
    <h1 class="text-5xl font-bold mt-4">401 Unauthorized</h1>
    <p class="text-xl mt-2 text-gray-600 dark:text-gray-400">認証が必要です。</p>
    <p class="mt-4 max-w-md">このページにアクセスするにはログインが必要です。セッションがタイムアウトしたか、まだログインしていない可能性があります。</p>
    <n-button type="primary" size="large" class="mt-8" @click="$router.push({ name: 'Login' })">
      ログインページに戻る
    </n-button>
  </div>
</template>

<script setup lang="ts">
import { NButton, NIcon } from 'naive-ui';
</script>
