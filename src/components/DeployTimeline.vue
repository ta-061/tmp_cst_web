<!-- path: src/components/DeployTimeline.vue -->
<template>
  <n-timeline>
    <n-timeline-item
      v-for="item in items"
      :key="item.buildId"
      :type="getStatusType(item.status)"
      :title="item.status.toUpperCase()"
      :time="formatDate(item.executedAt)"
      :content="`Build ID: ${item.buildId}`"
    />
  </n-timeline>
</template>

<script setup lang="ts">
import { NTimeline, NTimelineItem } from 'naive-ui';
import type { PropType } from 'vue';
import type { Deploy } from '@/types/deploy';

type StatusType = 'default' | 'success' | 'error' | 'warning' | 'info';

const props = defineProps({
  items: {
    type: Array as PropType<Deploy[]>,
    required: true,
  },
});

const getStatusType = (status: Deploy['status']): StatusType => {
  switch (status) {
    case 'succeeded':
      return 'success';
    case 'failed':
      return 'error';
    case 'running':
      return 'warning';
    case 'queued':
      return 'info';
    default:
      return 'default';
  }
};

const formatDate = (dateString: string) => {
  return new Date(dateString).toLocaleString('ja-JP');
};
</script>
