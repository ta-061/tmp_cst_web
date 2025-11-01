<!-- path: src/App.vue -->
<template>
  <n-config-provider :theme="activeTheme" :theme-overrides="naiveThemeOverrides" :locale="ja" :date-locale="dateJa">
    <v-theme-provider :theme="isDark ? 'dark' : 'light'">
      <n-dialog-provider>
        <n-message-provider>
          <n-notification-provider>
            <router-view />
          </n-notification-provider>
        </n-message-provider>
      </n-dialog-provider>
    </v-theme-provider>
  </n-config-provider>
</template>

<script setup lang="ts">
import { computed, watch, onMounted } from 'vue';
import {
  NConfigProvider,
  NDialogProvider,
  NMessageProvider,
  NNotificationProvider,
  darkTheme,
  jaJP,
  dateJaJP
} from 'naive-ui';
import type { GlobalThemeOverrides } from 'naive-ui';
import { useTheme as useVuetifyTheme } from 'vuetify';
import { generateNaiveThemeOverrides, generateVuetifyTheme } from './lib/tokens-map';
import { useThemeStore } from './store/theme';

const themeStore = useThemeStore();
const vuetifyTheme = useVuetifyTheme();

const ja = jaJP;
const dateJa = dateJaJP;

const isDark = computed(() => themeStore.isDark);

const activeTheme = computed(() => (isDark.value ? darkTheme : undefined));

const naiveThemeOverrides = computed<GlobalThemeOverrides>(() =>
  generateNaiveThemeOverrides(isDark.value ? 'dark' : 'light')
);

// Watch for changes in the dark mode state and update themes accordingly
watch(isDark, (newVal) => {
  // Update Vuetify theme
  vuetifyTheme.global.name.value = newVal ? 'dark' : 'light';

  // Add/remove .dark class from the html element for tokens.css
  document.documentElement.classList.toggle('dark', newVal);
}, { immediate: true });


onMounted(() => {
  // Initialize themes on component mount
  vuetifyTheme.themes.value.light = generateVuetifyTheme('light') as any;
  vuetifyTheme.themes.value.dark = generateVuetifyTheme('dark') as any;
  vuetifyTheme.global.name.value = isDark.value ? 'dark' : 'light';
  document.documentElement.classList.toggle('dark', isDark.value);
});
</script>

<style>
/* Ensure Vuetify components inherit the global font family */
.v-application {
  font-family: var(--font-family-sans) !important;
}
</style>
