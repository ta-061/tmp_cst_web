// path: src/store/theme.ts
import { defineStore } from 'pinia';
import { ref, computed, onMounted, onUnmounted } from 'vue';

type Theme = 'light' | 'dark' | 'system';

export const useThemeStore = defineStore('theme', () => {
  const theme = ref<Theme>((localStorage.getItem('theme') as Theme) || 'system');
  const prefersDark = ref(window.matchMedia('(prefers-color-scheme: dark)').matches);

  const isDark = computed(() => {
    if (theme.value === 'system') {
      return prefersDark.value;
    }
    return theme.value === 'dark';
  });

  const setTheme = (newTheme: Theme) => {
    theme.value = newTheme;
    localStorage.setItem('theme', newTheme);
  };

  const onMediaChange = (e: MediaQueryListEvent) => {
    prefersDark.value = e.matches;
  };

  const mediaQueryList = window.matchMedia('(prefers-color-scheme: dark)');

  onMounted(() => {
    mediaQueryList.addEventListener('change', onMediaChange);
  });

  onUnmounted(() => {
    mediaQueryList.removeEventListener('change', onMediaChange);
  });

  return {
    theme,
    isDark,
    setTheme,
  };
});
