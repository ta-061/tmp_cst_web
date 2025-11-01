<!-- path: src/pages/articles/ArticleEditPage.vue -->
<template>
  <div class="space-y-6">
    <header class="flex flex-wrap justify-between items-center gap-4 pb-6 border-b">
      <div>
        <h1 class="text-3xl font-bold">{{ isNewArticle ? '記事の新規作成' : '記事の編集' }}</h1>
        <div class="flex items-center gap-2 mt-2" v-if="!isNewArticle && articleData.updatedAt">
          <n-tag :type="articleData.status === 'published' ? 'success' : 'warning'">
            {{ articleData.status }}
          </n-tag>
          <p class="text-sm text-gray-500">最終保存: {{ new Date(articleData.updatedAt).toLocaleString() }}</p>
        </div>
      </div>
      <div class="flex items-center gap-2">
        <n-button @click="handleSaveDraft" :loading="isSaving">下書き保存</n-button>
        <n-button type="primary" @click="handlePublish" :loading="isSaving">公開</n-button>
        <n-button type="error" @click="handleDelete" v-if="!isNewArticle">削除</n-button>
      </div>
    </header>

    <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-6">
      <!-- Left Column: Editor Form -->
      <div class="flex flex-col gap-6">
        <n-form ref="formRef" :model="articleData">
            <n-form-item label="タイトル" path="title" :rule="toFormValidator(articleSchema.shape.title) as any">
                <n-input v-model:value="articleData.title" placeholder="記事のタイトルを入力" />
            </n-form-item>
             <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <n-form-item label="公開日" path="date" :rule="toFormValidator(articleSchema.shape.date) as any">
                    <n-date-picker :value="articleData.date ? new Date(articleData.date).getTime() : null" @update:value="articleData.date = $event ? new Date($event).toISOString() : ''" type="date" class="w-full" />
                </n-form-item>
                <n-form-item label="カテゴリ" path="category" :rule="toFormValidator(articleSchema.shape.category) as any">
                    <n-select v-model:value="articleData.category" :options="categoryOptions" />
                </n-form-item>
             </div>
            <n-form-item label="概要" path="summary">
                <n-input v-model:value="articleData.summary" type="textarea" placeholder="記事の簡単な概要を入力" />
            </n-form-item>
            <n-form-item label="記事本文" path="content">
                <TinyEditor v-model="articleData.content!" :init="tinyEditorConfig" />
            </n-form-item>
        </n-form>
      </div>

      <!-- Right Column: Live Preview -->
      <div class="flex flex-col">
        <h2 class="text-base font-medium pb-2">ライブプレビュー</h2>
        <PreviewShell :article-data="articleData as Article" class="h-[80vh]" />
      </div>
    </div>

    <InsertAssetModal ref="insertAssetModal" />
    <ConfirmDialog ref="confirmDialog" />
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, computed, reactive } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useQuery, useMutation, useQueryClient } from '@tanstack/vue-query';
import { z } from 'zod';
import { toFormValidator } from '@vee-validate/zod';
import { NButton, NInput, NDatePicker, NSelect, NForm, NFormItem, NTag, useMessage } from 'naive-ui';
import apiClient from '@/lib/axios';
import TinyEditor from '@/components/TinyEditor.vue';
import PreviewShell from '@/components/PreviewShell.vue';
import InsertAssetModal from '@/components/InsertAssetModal.vue';
import ConfirmDialog from '@/components/ConfirmDialog.vue';
import type { Article, DraftArticle } from '@/types/article';

// --- Zod Schema for Validation ---
const articleSchema = z.object({
  title: z.string().min(1, 'タイトルは必須です'),
  date: z.string().min(1, '公開日は必須です'),
  category: z.string().min(1, 'カテゴリは必須です'),
  content: z.string().optional(),
  summary: z.string().optional(),
});

const route = useRoute();
const router = useRouter();
const queryClient = useQueryClient();
const message = useMessage();

const articleId = computed(() => route.params.id as string | undefined);
const isNewArticle = computed(() => !articleId.value);
const isSaving = ref(false);

const formRef = ref<InstanceType<typeof NForm> | null>(null);
const insertAssetModal = ref<InstanceType<typeof InsertAssetModal> | null>(null);
const confirmDialog = ref<InstanceType<typeof ConfirmDialog> | null>(null);


const articleData = reactive<Partial<Article | DraftArticle>>({
    title: '',
    date: new Date().toISOString(),
    category: 'お知らせ',
    summary: '',
    content: '',
    status: 'draft'
});

const categoryOptions = [
  { label: 'お知らせ', value: 'お知らせ' },
  { label: 'イベント', value: 'イベント' },
  { label: '研究成果', value: '研究成果' },
];


// --- Data Fetching ---
const fetchArticle = async (id: string): Promise<Article> => {
  const { data } = await apiClient.get(`/articles/${id}`);
  return data;
};

const { data: fetchedArticle, isLoading } = useQuery({
  queryKey: ['article', articleId],
  queryFn: () => fetchArticle(articleId.value!),
  enabled: !isNewArticle.value,
});

onMounted(() => {
    if (fetchedArticle.value) {
        Object.assign(articleData, fetchedArticle.value);
    }
})

// --- Data Mutation ---
const saveArticle = async (article: Partial<Article>) => {
    const method = isNewArticle.value ? 'post' : 'put';
    const url = isNewArticle.value ? '/articles' : `/articles/${articleId.value}`;
    const { data } = await apiClient[method](url, article);
    return data;
}

const saveMutation = useMutation({
    mutationFn: saveArticle,
    onSuccess: (data) => {
        message.success('記事が正常に保存されました。');
        queryClient.invalidateQueries({ queryKey: ['articles'] });
        if(isNewArticle.value) {
            router.replace({ name: 'ArticleEdit', params: { id: data.id }});
        }
    },
    onError: () => message.error('保存中にエラーが発生しました。'),
    onSettled: () => isSaving.value = false
})

// --- Event Handlers ---
const handleSave = async (status: 'draft' | 'published') => {
    try {
        await formRef.value?.validate();
        isSaving.value = true;
        saveMutation.mutate({ ...articleData, status } as Article);
    } catch (errors) {
        message.error('フォーム入力に誤りがあります。');
    }
};
const handleSaveDraft = () => handleSave('draft');
const handlePublish = () => handleSave('published');


const handleDelete = async () => {
    const confirmed = await confirmDialog.value?.open({
        title: '記事を削除',
        content: 'この記事を完全に削除しますか？',
        positiveText: '削除',
        positiveButtonType: 'error'
    });
    if (confirmed) {
        // TODO: Implement delete mutation
        message.success('記事を削除しました（シミュレーション）');
        router.push({ name: 'Articles' });
    }
}

// --- TinyMCE Integration ---
const handleImageUpload = async (callback: (url: string, meta: { alt: string, width?: number, class?: string }) => void) => {
    const result = await insertAssetModal.value?.open();
    if (result) {
        callback(result.src, { alt: result.alt, width: result.width, class: result.class });
    }
};

const tinyEditorConfig = {
    file_picker_callback: (callback: any, value: any, meta: any) => {
        if (meta.filetype === 'image') {
            handleImageUpload(callback);
        }
    },
};

</script>
