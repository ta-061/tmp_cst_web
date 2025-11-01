<!-- path: src/pages/settings/SettingsPage.vue -->
<template>
  <div class="space-y-8 max-w-4xl mx-auto">
    <header>
      <h1 class="text-3xl font-bold">プロフィールと設定</h1>
      <p class="text-gray-500 dark:text-gray-400">アカウント情報の管理、表示テーマの切り替えができます。</p>
    </header>

    <!-- Profile Card -->
    <n-card>
      <div class="flex flex-col md:flex-row items-center gap-6">
        <n-avatar :size="96" round src="https://i.pravatar.cc/150?u=a042581f4e29026704d" />
        <div class="flex-grow">
          <h2 class="text-2xl font-bold">{{ auth.user?.name }}</h2>
          <p class="text-gray-500">{{ auth.user?.email }}</p>
          <p class="text-sm text-gray-500 mt-1">役割: {{ auth.user?.role }}</p>
        </div>
        <n-button>プロフィール編集</n-button>
      </div>
    </n-card>

    <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <!-- Theme Switcher -->
        <n-card title="テーマ設定">
            <p class="mb-4 text-gray-500">管理画面の表示モードを選択します。</p>
            <ThemeToggle />
        </n-card>

        <!-- Session Information -->
        <n-card title="アクティブなセッション">
             <div class="flex items-center gap-4 p-4 rounded-lg bg-gray-50 dark:bg-gray-800">
                <n-icon size="32" class="text-green-500">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path fill="currentColor" d="M20 18c1.1 0 1.99-.9 1.99-2L22 6c0-1.1-.9-2-2-2H4c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2H0v2h24v-2zM4 6h16v10H4z"/></svg>
                </n-icon>
                <div class="flex-grow">
                    <p class="font-medium">Chrome on macOS</p>
                    <p class="text-sm text-gray-500">現在のセッション</p>
                </div>
            </div>
            <n-button class="mt-4" block>すべてのセッションからログアウト</n-button>
        </n-card>
    </div>

     <!-- Account Actions -->
    <n-card title="アカウント操作" :bordered="false" header-class="border-b" content-class="divide-y">
       <div class="py-4 flex justify-between items-center">
        <div>
          <h3 class="font-medium">サインアウト</h3>
          <p class="mt-1 text-sm text-gray-500">管理者パネルから安全にサインアウトします。</p>
        </div>
        <n-button type="error" @click="auth.logout">サインアウト</n-button>
      </div>
    </n-card>

  </div>
</template>

<script setup lang="ts">
import { NCard, NAvatar, NButton, NIcon } from 'naive-ui';
import ThemeToggle from '@/components/ThemeToggle.vue';
import { useAuthStore } from '@/store/auth';

const auth = useAuthStore();
</script>
