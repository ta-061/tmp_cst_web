<!-- path: src/pages/deploys/DeploysPage.vue -->
<template>
  <div class="space-y-8 max-w-4xl mx-auto">
    <header>
      <h1 class="text-3xl font-bold">デプロイ管理</h1>
      <p class="text-gray-500 dark:text-gray-400">Webサイトのコンテンツを本番環境に反映します。</p>
    </header>

    <!-- Deploy Control -->
    <n-card title="新規デプロイ">
      <div class="space-y-4">
        <p>現在のデプロイが進行中です。完了までお待ちください。</p>
        <n-button type="primary" size="large" :loading="isDeploying" :disabled="isDeploying" @click="startDeploy">
          <template #icon><n-icon><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path fill="currentColor" d="M4 19v-2h16v2zm8-5.5l-5-5l1.4-1.4l2.6 2.6V3h2v6.7l2.6-2.6l1.4 1.4z"/></svg></n-icon></template>
          デプロイを開始
        </n-button>
      </div>
    </n-card>

    <!-- Version Verification -->
    <n-card title="バージョン確認">
       <template #header-extra>
        <n-button @click="() => refetchVersion()" :loading="isVersionLoading" size="small">再確認</n-button>
      </template>
      <div v-if="versionData" class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label class="text-sm font-medium text-gray-500">現在のBuild ID</label>
            <p class="font-mono text-lg bg-gray-100 dark:bg-gray-800 p-2 rounded">{{ versionData.buildId }}</p>
          </div>
           <div>
            <label class="text-sm font-medium text-gray-500">デプロイ済みBuild ID</label>
            <p class="font-mono text-lg bg-gray-100 dark:bg-gray-800 p-2 rounded">{{ deploys.data.value?.[0]?.buildId }}</p>
          </div>
      </div>
       <n-alert v-if="versionMatch" title="Build IDが一致しました" type="success" class="mt-4">
        正常にデプロイされています。
      </n-alert>
       <n-alert v-else title="Build IDが一致しません" type="warning" class="mt-4">
        デプロイが保留中または失敗した可能性があります。
      </n-alert>
    </n-card>

    <!-- Deploy Timeline -->
    <n-card title="デプロイ進捗">
      <div v-if="deploys.isLoading.value"><n-skeleton text :repeat="5" /></div>
      <DeployTimeline v-if="deploys.data.value" :items="deploys.data.value" />
    </n-card>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import { useQuery } from '@tanstack/vue-query';
import { NCard, NButton, NIcon, NSkeleton, NAlert } from 'naive-ui';
import apiClient from '@/lib/axios';
import DeployTimeline from '@/components/DeployTimeline.vue';
import type { Deploy } from '@/types/deploy';

const isDeploying = ref(false);

// Fetch version.json from the public folder
const fetchVersion = async () => {
    // Note: The path is relative to the domain root, not the /admin base
    const response = await fetch('/version.json');
    return response.json();
};

const { data: versionData, refetch: refetchVersion, isLoading: isVersionLoading } = useQuery({
    queryKey: ['version'],
    queryFn: fetchVersion
})


const fetchDeploys = async (): Promise<Deploy[]> => {
    const { data } = await apiClient.get('/deploys/recent');
    return data;
}
const deploys = useQuery({
    queryKey: ['deploys'],
    queryFn: fetchDeploys
});

const versionMatch = computed(() => {
    if(!versionData.value || !deploys.data.value) return false;
    return versionData.value.buildId === deploys.data.value[0].buildId
})

const startDeploy = () => {
  isDeploying.value = true;
  // Simulate deploy process
  setTimeout(() => {
    isDeploying.value = false;
    deploys.refetch();
  }, 5000);
};
</script>
