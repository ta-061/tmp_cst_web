<!-- path: src/pages/articles/ArticlesPage.vue -->
<template>
  <div class="space-y-6">
    <header class="flex flex-wrap items-center justify-between gap-4">
      <div>
        <h1 class="text-3xl font-bold">記事管理</h1>
        <p class="text-gray-500 dark:text-gray-400">コンテンツの作成、編集、公開を管理します。</p>
      </div>
      <n-button type="primary" @click="createNewArticle">
        <template #icon><n-icon><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path fill="currentColor" d="M12 20c-4.41 0-8-3.59-8-8s3.59-8 8-8s8 3.59 8 8s-3.59 8-8 8M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10s10-4.48 10-10S17.52 2 12 2m.5 5v3.5h3.5v3H12.5V17h-3v-3.5H6v-3h3.5V7z"/></svg></n-icon></template>
        新規記事作成
      </n-button>
    </header>

    <n-tabs type="line" animated v-model:value="activeTab" @update:value="refetch">
      <n-tab-pane name="drafts" tab="下書き" />
      <n-tab-pane name="published" tab="公開済み" />
    </n-tabs>

    <!-- Filters -->
    <div class="flex flex-wrap items-center gap-4">
      <n-input placeholder="キーワードで検索" v-model:value="filters.keyword" clearable />
      <n-select placeholder="カテゴリ" v-model:value="filters.category" :options="categoryOptions" clearable style="min-width: 150px;"/>
      <n-date-picker v-model:value="filters.year" type="year" clearable />
      <n-button @click="() => refetch()">検索</n-button>
    </div>

    <UnifiedDataTable
      :columns="columns"
      :items="data?.data || []"
      :loading="isLoading"
    >
      <template #item.actions="{ item }">
        <div class="flex items-center justify-end gap-2">
            <n-button size="small" @click="editArticle(item.id)">編集</n-button>
            <n-button v-if="activeTab === 'drafts'" size="small" type="primary">公開</n-button>
             <n-button v-if="activeTab === 'published'" size="small" type="warning">非公開</n-button>
            <n-button size="small" type="error" @click="handleDelete(item.id)">削除</n-button>
        </div>
      </template>
    </UnifiedDataTable>

     <ConfirmDialog ref="confirmDialog" />
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed } from 'vue';
import { useRouter } from 'vue-router';
import { useQuery, useQueryClient } from '@tanstack/vue-query';
import { NButton, NTabs, NTabPane, NInput, NSelect, NDatePicker, NIcon, useDialog } from 'naive-ui';
import apiClient from '@/lib/axios';
import UnifiedDataTable from '@/components/UnifiedDataTable.vue';
import ConfirmDialog from '@/components/ConfirmDialog.vue';
import type { Article } from '@/types/article';

const router = useRouter();
const queryClient = useQueryClient();
const naiveDialog = useDialog();
const confirmDialog = ref<InstanceType<typeof ConfirmDialog> | null>(null);

const activeTab = ref<'drafts' | 'published'>('drafts');
const filters = reactive({
  keyword: '',
  category: null,
  year: null,
});

const categoryOptions = [
  { label: 'お知らせ', value: 'お知らせ' },
  { label: 'イベント', value: 'イベント' },
  { label: '研究成果', value: '研究成果' },
];

const columns = computed(() => [
  { title: 'タイトル', key: 'title', sortable: true },
  { title: '公開日', key: 'date', sortable: true },
  { title: 'カテゴリ', key: 'category' },
  { title: '最終更新', key: 'updatedAt' },
  { title: '所有者', key: 'owner.name' },
  { title: 'アクション', key: 'actions', align: 'end' },
]);

const fetchArticles = async () => {
  const status = activeTab.value === 'drafts' ? 'draft' : 'published';
  const { data } = await apiClient.get('/articles', { params: { status, ...filters } });
  return data;
};

const { data, isLoading, refetch } = useQuery<{ data: Article[] }>({
  queryKey: ['articles', activeTab, filters],
  queryFn: fetchArticles,
});

const createNewArticle = () => {
  router.push({ name: 'ArticleNew' });
};

const editArticle = (id: string) => {
    // When editing a published article, show a dialog
    if (activeTab.value === 'published') {
        naiveDialog.info({
            title: '編集方法の選択',
            content: 'この記事の新しいドラフトを作成して編集しますか？',
            positiveText: 'ドラフトを作成',
            negativeText: '直接編集する',
            onPositiveClick: () => router.push({ name: 'ArticleEdit', params: { id }, query: { branch: 'true' } }),
            onNegativeClick: () => router.push({ name: 'ArticleEdit', params: { id } })
        });
    } else {
        router.push({ name: 'ArticleEdit', params: { id } });
    }
};

const handleDelete = async (id: string) => {
    const confirmed = await confirmDialog.value?.open({
        title: '記事の削除',
        content: 'この記事を本当に削除しますか？この操作は元に戻せません。',
        positiveText: '削除',
        positiveButtonType: 'error'
    });

    if (confirmed) {
        // TODO: Call mutation to delete article
        console.log(`Deleting article ${id}`);
        // await deleteArticleMutation.mutateAsync(id);
        queryClient.invalidateQueries({ queryKey: ['articles'] });
    }
};
</script>
