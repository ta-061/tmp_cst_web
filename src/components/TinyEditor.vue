<!-- path: src/components/TinyEditor.vue -->
<template>
  <div :class="{ 'dark': isDark }">
    <editor
      :api-key="apiKey"
      :init="editorConfig"
      v-model="content"
      @update:modelValue="$emit('update:modelValue', $event)"
    />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import Editor from '@tinymce/tinymce-vue';
import { useThemeStore } from '@/store/theme';

const props = defineProps<{
  modelValue: string;
}>();

const emit = defineEmits(['update:modelValue']);

const content = computed({
  get: () => props.modelValue,
  set: (value) => emit('update:modelValue', value),
});

const themeStore = useThemeStore();
const isDark = computed(() => themeStore.isDark);

// It's recommended to use an environment variable for the API key
const apiKey = 'YOUR_TINYMCE_API_KEY'; // Replace with your actual key or env variable

const editorConfig = computed(() => ({
  // Requirement: self-hosted TinyMCE
  skin: false,
  content_css: false,

  // Use light or dark mode skin based on the current theme
  skin_url: `/vendor/tinymce/skins/ui/${isDark.value ? 'oxide-dark' : 'oxide'}`,
  content_css_url: `/vendor/tinymce/skins/content/${isDark.value ? 'dark' : 'default'}/content.min.css`,

  height: 500,
  menubar: false,
  plugins: [
    'advlist', 'autolink', 'lists', 'link', 'image', 'charmap', 'preview',
    'anchor', 'searchreplace', 'visualblocks', 'code', 'fullscreen',
    'insertdatetime', 'media', 'table', 'help', 'wordcount'
  ],
  toolbar: 'undo redo | blocks | ' +
    'bold italic forecolor | alignleft aligncenter ' +
    'alignright alignjustify | bullist numlist outdent indent | ' +
    'removeformat | link image | help',

  // --- Security Requirements ---
  paste_data_images: false, // Disallow pasting images directly
  // style_formats_merge: false, // Disallow style formats
  // Allow only specific elements and attributes
  valid_elements: 'p[class],br,strong,em,b,i,u,ul[class],ol[class],li[class],a[href|target|rel],img[src|alt|width|class]',

  // --- Content Styling ---
  // Apply the application's own theme to the editor content for accurate preview
  content_style: `
    @import url('/src/styles/tokens.css');
    @import url('/src/styles/theme.css');
    body {
      background-color: var(--color-background-component);
      color: var(--color-text-primary);
    }
  `,

  // Custom file picker for the InsertAssetModal
  file_picker_callback: (callback: (url: string, meta: { alt: string, width?: number, class?: string }) => void, value: string, meta: Record<string, any>) => {
    // TODO: Implement the callback to open the InsertAssetModal.vue
    // This will be handled in ArticleEditPage.vue
    console.log('File picker called', { value, meta });

    // Example of how it would work:
    // 1. Open the InsertAssetModal
    // 2. On asset selection, get the final path
    // 3. Call the callback: callback('FINAL_PATH', { alt: 'My alt text' });
  },

  // TODO(security): Ensure image upload handler is secure.
  // The upload will be handled by our custom InsertAssetModal, not TinyMCE's default.
  images_upload_handler: undefined,
}));
</script>

<style scoped>
/* Scoped styles can be added if needed to override TinyMCE chrome */
</style>
