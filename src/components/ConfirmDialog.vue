<!-- path: src/components/ConfirmDialog.vue -->
<template>
  <n-modal
    v-model:show="showModal"
    preset="dialog"
    :title="title"
    :content="content"
    :positive-text="positiveText"
    :negative-text="negativeText"
    :positive-button-props="{ type: positiveButtonType }"
    @positive-click="handlePositiveClick"
    @negative-click="handleNegativeClick"
  />
</template>

<script setup lang="ts">
import { ref, defineExpose } from 'vue';
import { NModal } from 'naive-ui';
import type { ButtonProps } from 'naive-ui';

interface ConfirmDialogOptions {
  title: string;
  content: string;
  positiveText?: string;
  negativeText?: string;
  positiveButtonType?: ButtonProps['type'];
}

const showModal = ref(false);
const title = ref('');
const content = ref('');
const positiveText = ref('Confirm');
const negativeText = ref('Cancel');
const positiveButtonType = ref<ButtonProps['type']>('primary');

let resolvePromise: (value: boolean) => void;

const open = (options: ConfirmDialogOptions): Promise<boolean> => {
  title.value = options.title;
  content.value = options.content;
  positiveText.value = options.positiveText || 'Confirm';
  negativeText.value = options.negativeText || 'Cancel';
  positiveButtonType.value = options.positiveButtonType || 'primary';
  showModal.value = true;

  return new Promise<boolean>((resolve) => {
    resolvePromise = resolve;
  });
};

const handlePositiveClick = () => {
  resolvePromise(true);
  showModal.value = false;
};

const handleNegativeClick = () => {
  resolvePromise(false);
  showModal.value = false;
};

defineExpose({ open });
</script>
