<!-- path: src/components/PreviewShell.vue -->
<template>
  <div class="w-full h-full bg-white border border-gray-300 dark:border-gray-700 rounded-lg shadow-sm">
     <div class="h-10 bg-gray-100 dark:bg-gray-700 flex items-center px-4 rounded-t-lg border-b border-gray-300 dark:border-gray-700">
      <div class="flex items-center gap-1.5">
        <div class="size-3 rounded-full bg-red-400"></div>
        <div class="size-3 rounded-full bg-yellow-400"></div>
        <div class="size-3 rounded-full bg-green-400"></div>
      </div>
    </div>
    <iframe ref="previewFrame" class="w-full h-[calc(100%-2.5rem)] border-0" title="Article Preview"></iframe>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted, watch } from 'vue';
import type { Article } from '@/types/article';

const props = defineProps<{
  articleData: Partial<Article>;
}>();

const previewFrame = ref<HTMLIFrameElement | null>(null);

// Debounce function to limit how often the preview is updated
const debounce = <F extends (...args: any[]) => any>(func: F, waitFor: number) => {
  let timeout: number;
  return (...args: Parameters<F>): void => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), waitFor);
  };
};

const updateIframeContent = () => {
  if (!previewFrame.value) return;

  // In a real application, you might have a separate preview.html file
  // or a dedicated preview server. For this template, we construct the HTML dynamically.
  // This approach is simple but be cautious of XSS if user-provided data isn't sanitized.
  const htmlContent = `
    <!DOCTYPE html>
    <html lang="ja">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Preview</title>
      <style>
        /* It's better to link to the same theme.css for 100% accuracy */
        body { font-family: sans-serif; padding: 2rem; color: #333; line-height: 1.6; }
        h1 { font-size: 2rem; margin-bottom: 0.5rem; }
        .meta { color: #666; font-size: 0.9rem; margin-bottom: 1.5rem; }
        .summary { font-style: italic; color: #555; border-left: 3px solid #ccc; padding-left: 1rem; margin-bottom: 2rem; }
      </style>
    </head>
    <body>
      <h1>${props.articleData.title || '記事のタイトル'}</h1>
      <div class="meta">
        <span>${props.articleData.date || '日付'}</span> | <span>${props.articleData.category || 'カテゴリ'}</span>
      </div>
      <div class="summary">
        <p>${props.articleData.summary || '記事の概要'}</p>
      </div>
      <hr>
      <div>${props.articleData.content || '<p>記事の本文がここに表示されます。</p>'}</div>
    </body>
    </html>
  `;

  if (previewFrame.value.contentWindow) {
      previewFrame.value.srcdoc = htmlContent;
  }
};

const debouncedUpdate = debounce(updateIframeContent, 300);

watch(() => props.articleData, debouncedUpdate, { deep: true });

onMounted(() => {
  updateIframeContent();
});

/**
 * --- Security Note on postMessage (if used) ---
 * If this component were to receive content via postMessage instead of props:
 *
 * const handleMessage = (event: MessageEvent) => {
 *   // IMPORTANT: Always verify the origin of the message
 *   const adminUIOrigin = 'http://localhost:5173'; // Should be from env variable
 *   if (event.origin !== adminUIOrigin) {
 *     console.warn('Message received from untrusted origin:', event.origin);
 *     return;
 *   }
 *
 *   // Process the data...
 *   // const data = event.data;
 *   // updateIframeContent(data);
 * };
 *
 * window.addEventListener('message', handleMessage);
 * onUnmounted(() => window.removeEventListener('message', handleMessage));
 */
</script>
