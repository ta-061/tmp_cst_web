<!-- path: src/pages/errors/Error403.vue -->
<template>
  <div class="flex flex-col items-center justify-center text-center px-4 py-16">
    <n-icon size="96" class="text-orange-500">
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path fill="currentColor" d="M12 1L2 22h20zm0 4.5L18.5 20H5.5zM11 10v4h2v-4zm0 6v2h2v-2z"/></svg>
    </n-icon>
    <h1 class="text-5xl font-bold mt-4">403 Forbidden</h1>
    <p class="text-xl mt-2 text-gray-600 dark:text-gray-400">アクセスが拒否されました。</p>
    <p class="mt-4 max-w-md">このページを表示する権限がありません。アクセス権が必要な場合は、システム管理者にお問い合わせください。</p>
    <n-button type="primary" size="large" class="mt-8" @click="$router.push({ name: 'Dashboard' })">
      ダッシュボードに戻る
    </n-button>
  </div>
</template>

<script setup lang="ts">
import { NButton, NIcon } from 'naive-ui';
</script>
