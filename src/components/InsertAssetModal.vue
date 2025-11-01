<!-- path: src/components/InsertAssetModal.vue -->
<template>
  <n-modal v-model:show="showModal" preset="card" style="width: 600px;" title="画像/PDF挿入">
    <n-tabs type="line" animated>
      <n-tab-pane name="upload" tab="アップロード">
        <div v-if="!uploading && !finalPath">
          <n-upload
            directory-dnd
            :max="1"
            @change="handleFileChange"
            :show-file-list="false"
            accept="image/png,image/jpeg,image/gif,application/pdf"
          >
            <n-upload-dragger>
              <div style="margin-bottom: 12px;">
                <n-icon size="48" :depth="3">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 12V8a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2v-2m12-4l-3.375 2.25L13.5 9l-4.5 6m-3-4l1.5-2l3 4"/></svg>
                </n-icon>
              </div>
              <n-text>クリックまたはドラッグしてファイルをアップロード</n-text>
            </n-upload-dragger>
          </n-upload>
        </div>
        <div v-if="uploading">
          <n-progress type="line" :percentage="uploadProgress" indicator-placement="inside" />
          <n-text>アップロード中...</n-text>
        </div>
        <div v-if="finalPath">
          <n-h3>メタ情報入力</n-h3>
          <n-form-item label="代替テキスト (alt)" required>
            <n-input v-model:value="altText" placeholder="画像の内容を説明するテキスト" />
          </n-form-item>
          <n-form-item label="横幅 (px) (任意)">
            <n-input-number v-model:value="width" />
          </n-form-item>
           <n-form-item label="配置">
              <n-radio-group v-model:value="align" name="align-group">
                <n-radio-button value="left" label="左" />
                <n-radio-button value="center" label="中央" />
                <n-radio-button value="right" label="右" />
              </n-radio-group>
            </n-form-item>
          <n-button type="primary" @click="handleInsert" :disabled="!altText">挿入</n-button>
        </div>
      </n-tab-pane>
      <n-tab-pane name="existing" tab="既存のファイルから選択">
        <n-empty description="この機能は未実装です" />
      </n-tab-pane>
    </n-tabs>
  </n-modal>
</template>

<script setup lang="ts">
import { ref, defineExpose, watch } from 'vue';
import {
  NModal, NTabs, NTabPane, NUpload, NUploadDragger, NIcon,
  NText, NProgress, NH3, NFormItem, NInput, NInputNumber,
  NRadioGroup, NRadioButton, NButton, NEmpty, useMessage
} from 'naive-ui';
import type { UploadFileInfo } from 'naive-ui';
import apiClient from '@/lib/axios';

const showModal = ref(false);
const uploading = ref(false);
const uploadProgress = ref(0);
const finalPath = ref<string | null>(null);
const altText = ref('');
const width = ref<number | null>(null);
const align = ref('left');

const message = useMessage();
let resolvePromise: (value: { src: string; alt: string; width?: number; class?: string; } | null) => void;

// Function to open the modal, returns a promise
const open = (): Promise<{ src: string; alt: string; width?: number; class?: string; } | null> => {
  resetState();
  showModal.value = true;
  return new Promise((resolve) => {
    resolvePromise = resolve;
  });
};

const resetState = () => {
    uploading.value = false;
    uploadProgress.value = 0;
    finalPath.value = null;
    altText.value = '';
    width.value = null;
    align.value = 'left';
}

const handleFileChange = async ({ file }: { file: UploadFileInfo }) => {
  if (!file.file) return;

  uploading.value = true;
  const selectedFile = file.file;

  try {
    // 1. Get presigned URL from our backend
    const presignResponse = await apiClient.post('/uploads/presign', {
      filename: selectedFile.name,
      contentType: selectedFile.type,
    });

    const { uploadUrl, finalPath: returnedPath } = presignResponse.data;

    // 2. Upload file to S3 using the presigned URL
    // For this mock, we use a simple PUT to a dummy URL. In a real scenario,
    // you would use axios.put(uploadUrl, selectedFile, { headers: { 'Content-Type': selectedFile.type }})
    // For simplicity, we'll just simulate the upload.
    await new Promise(resolve => setTimeout(resolve, 1500)); // Simulate upload time
    uploadProgress.value = 100;

    // 3. Store the final path for metadata input
    finalPath.value = returnedPath;

  } catch (error) {
    message.error('アップロードに失敗しました。');
    console.error(error);
    resetState();
  } finally {
    uploading.value = false;
  }
};

const handleInsert = () => {
  if (resolvePromise) {
    resolvePromise({
      src: finalPath.value!,
      alt: altText.value,
      width: width.value || undefined,
      class: `align-${align.value}`,
    });
  }
  showModal.value = false;
};


// Close modal without resolving
watch(showModal, (val) => {
    if(!val) {
        if(resolvePromise) resolvePromise(null);
    }
})


defineExpose({ open });

</script>
<style scoped>
.align-left { float: left; margin-right: 1em; margin-bottom: 1em; }
.align-center { display: block; margin-left: auto; margin-right: auto; }
.align-right { float: right; margin-left: 1em; margin-bottom: 1em; }
</style>
