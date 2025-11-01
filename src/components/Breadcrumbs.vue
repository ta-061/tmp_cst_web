<!-- path: src/components/Breadcrumbs.vue -->
<template>
  <n-breadcrumb>
    <n-breadcrumb-item v-for="item in items" :key="item.label">
      <router-link v-if="item.to" :to="item.to">
        {{ item.label }}
      </router-link>
      <span v-else>{{ item.label }}</span>
    </n-breadcrumb-item>
  </n-breadcrumb>
</template>

<script setup lang="ts">
import { NBreadcrumb, NBreadcrumbItem } from 'naive-ui';
import type { PropType } from 'vue';

interface BreadcrumbItem {
  label: string;
  to?: string | { name: string; params?: any };
}

defineProps({
  items: {
    type: Array as PropType<BreadcrumbItem[]>,
    required: true,
  },
});
</script>
