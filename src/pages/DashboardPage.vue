<!-- path: src/pages/DashboardPage.vue -->
<template>
  <div class="space-y-8">
    <header>
      <h1 class="text-3xl font-bold">こんにちは、{{ auth.user?.name }}さん</h1>
      <p class="text-gray-500 dark:text-gray-400">ダッシュボードへようこそ</p>
    </header>

    <div v-if="isLoading" class="grid gap-8 lg:grid-cols-3">
        <n-skeleton text :repeat="2" />
        <n-skeleton text :repeat="2" />
        <n-skeleton text :repeat="2" />
    </div>

    <div v-if="error">
        <n-alert title="Error Loading Data" type="error">
            {{ error.message }}
        </n-alert>
    </div>

    <div v-if="data" class="grid gap-8 lg:grid-cols-3">
      <!-- My Drafts Card -->
      <n-card class="lg:col-span-2" title="自分の下書き">
        <template #header-extra>
            <n-button @click="$router.push({ name: 'Articles' })" type="primary" size="small">全て見る</n-button>
        </template>
        <n-list hoverable clickable>
            <n-list-item v-for="draft in data.myDrafts" :key="draft.id" @click="editDraft(draft.id)">
                <n-thing :title="draft.title">
                    <template #description>
                        最終更新: {{ new Date(draft.updatedAt).toLocaleString() }}
                    </template>
                </n-thing>
            </n-list-item>
        </n-list>
        <n-empty v-if="!data.myDrafts.length" description="下書きはありません" class="py-8" />
      </n-card>

      <!-- Deletable Assets Card -->
      <n-card title="削除予定の画像">
         <div class="flex flex-col items-center justify-center h-full text-center">
            <n-statistic label="件数" :value="data.deletableAssets.count" />
            <n-button class="mt-4" type="default" size="small">詳細を確認して復旧</n-button>
         </div>
      </n-card>

      <!-- Recent Deploys Card -->
      <n-card class="lg:col-span-3" title="最近のデプロイ">
         <DeployTimeline :items="data.recentDeploys" />
      </n-card>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useQuery } from '@tanstack/vue-query';
import { NCard, NStatistic, NButton, NList, NListItem, NThing, NEmpty, NSkeleton, NAlert } from 'naive-ui';
import apiClient from '@/lib/axios';
import DeployTimeline from '@/components/DeployTimeline.vue';
import { useAuthStore } from '@/store/auth';
import { useRouter } from 'vue-router';
import type { DraftArticle } from '@/types/article';
import type { Deploy } from '@/types/deploy';

const auth = useAuthStore();
const router = useRouter();

interface DashboardData {
    myDrafts: DraftArticle[];
    deletableAssets: { count: number };
    recentDeploys: Deploy[];
}

const fetchDashboardData = async (): Promise<DashboardData> => {
    const { data } = await apiClient.get('/dashboard');
    return data;
}

const { data, isLoading, error } = useQuery({
    queryKey: ['dashboard'],
    queryFn: fetchDashboardData
})

const editDraft = (id: string) => {
    router.push({ name: 'ArticleEdit', params: { id }})
}
</script>
