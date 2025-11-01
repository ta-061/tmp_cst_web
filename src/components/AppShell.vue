<!-- path: src/components/AppShell.vue -->
<template>
  <n-layout has-sider style="height: 100vh;">
    <n-layout-sider
      bordered
      collapse-mode="width"
      :collapsed-width="64"
      :width="240"
      :native-scrollbar="false"
    >
      <div class="p-4 flex items-center gap-3">
        <n-avatar round size="medium" src="https://i.pravatar.cc/150?u=a042581f4e29026704d" />
        <div class="flex flex-col">
          <span class="font-semibold text-base">{{ auth.user?.name || 'User' }}</span>
          <span class="text-xs text-gray-500">{{ auth.user?.role || 'Role' }}</span>
        </div>
      </div>
      <n-menu
        :options="menuOptions"
        :value="activeMenuKey"
      />
      <div class="absolute bottom-4 w-full px-4">
        <ThemeToggle />
        <n-button @click="auth.logout" block secondary type="error" class="mt-2">
           <template #icon>
            <n-icon><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 8V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h7a2 2 0 0 0 2-2v-2m-5-4H5m11-4l4 4m-4 0l4-4"/></svg></n-icon>
          </template>
          Logout
        </n-button>
      </div>
    </n-layout-sider>
    <n-layout :native-scrollbar="false">
      <div class="p-4 sm:p-6 lg:p-8">
        <router-view v-slot="{ Component }">
          <template v-if="Component">
            <Suspense>
              <component :is="Component"></component>
              <template #fallback>
                <n-spin size="large" />
              </template>
            </Suspense>
          </template>
        </router-view>
      </div>
    </n-layout>
  </n-layout>
</template>

<script setup lang="ts">
import { h, computed, defineAsyncComponent } from 'vue';
import { RouterLink, useRoute } from 'vue-router';
import { NLayout, NLayoutSider, NMenu, NIcon, NAvatar, NButton, NSpin } from 'naive-ui';
import { useAuthStore } from '@/store/auth';

const ThemeToggle = defineAsyncComponent(() => import('./ThemeToggle.vue'));

const auth = useAuthStore();
const route = useRoute();

const menuOptions = [
  { label: () => h(RouterLink, { to: { name: 'Dashboard' } }, { default: () => 'Dashboard' }), key: 'Dashboard' },
  { label: () => h(RouterLink, { to: { name: 'Articles' } }, { default: () => '記事管理' }), key: 'Articles' },
  { label: () => h(RouterLink, { to: { name: 'Deploys' } }, { default: () => 'デプロイ管理' }), key: 'Deploys' },
  { label: () => h(RouterLink, { to: { name: 'Settings' } }, { default: () => '設定' }), key: 'Settings' },
];

const activeMenuKey = computed(() => route.name as string);

</script>
