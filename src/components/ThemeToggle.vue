<!-- path: src/components/ThemeToggle.vue -->
<template>
  <div class="flex items-center justify-center p-2 bg-gray-100 dark:bg-gray-800 rounded-lg">
    <n-button-group>
      <n-button @click="setTheme('light')" :type="theme === 'light' ? 'primary' : 'default'">
        <template #icon><n-icon><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path fill="currentColor" d="M12 7a5 5 0 1 1-4.995 5.217A5.002 5.002 0 0 1 12 7m0-2a7 7 0 1 0 .001 14.001A7 7 0 0 0 12 5"/></svg></n-icon></template>
      </n-button>
      <n-button @click="setTheme('dark')" :type="theme === 'dark' ? 'primary' : 'default'">
        <template #icon><n-icon><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path fill="currentColor" d="M12 21q-3.75 0-6.375-2.625T3 12q0-3.75 2.625-6.375T12 3q.35 0 .688.025t.662.075q-1.025.725-1.638 1.888T11.1 7.5q0 2.25 1.575 3.825T16.5 12.9q1.2 0 2.175-.513t1.575-1.337q.05.325.075.663T21 12q0 3.75-2.625 6.375T12 21"/></svg></n-icon></template>
      </n-button>
      <n-button @click="setTheme('system')" :type="theme === 'system' ? 'primary' : 'default'">
        <template #icon><n-icon><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path fill="currentColor" d="M4 21V9l-2-2l1-1l2 2h10l2-2l1 1l-2 2v12zm1-2h14V9H5zm4-2h6v-2H9zm-2 0V9h10v8zm2-5h6V9H9zm-4 7h14Z"/></svg></n-icon></template>
      </n-button>
    </n-button-group>
  </div>
</template>

<script setup lang="ts">
import { NButton, NButtonGroup, NIcon } from 'naive-ui';
import { useThemeStore } from '@/store/theme';
import { storeToRefs } from 'pinia';

const themeStore = useThemeStore();
const { theme } = storeToRefs(themeStore);
const { setTheme } = themeStore;
</script>
