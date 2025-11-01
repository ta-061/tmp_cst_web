<!-- path: src/components/UnifiedDataTable.vue -->
<template>
  <div>
    <v-data-table
      :headers="columns"
      :items="items"
      :loading="loading"
      :items-per-page="itemsPerPage"
      v-model:page="currentPage"
      class="elevation-1"
      item-value="id"
      density="comfortable"
    >
      <template v-for="(_, slot) in $slots" #[slot]="scope">
        <slot :name="slot" v-bind="scope" />
      </template>
      <template #loading>
        <v-skeleton-loader type="table-row@5"></v-skeleton-loader>
      </template>
      <template #no-data>
        <div class="text-center py-8">
          <p>データがありません。</p>
        </div>
      </template>
    </v-data-table>
    <div class="text-center pt-2">
      <v-pagination
        v-model="currentPage"
        :length="pageCount"
      ></v-pagination>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, PropType } from 'vue';
import { VDataTable, VPagination, VSkeletonLoader } from 'vuetify/components';

// This component uses Vuetify's VDataTable. A Naive UI version could be
// implemented here and switched via a prop if needed.

const props = defineProps({
  columns: {
    type: Array as PropType<any[]>,
    required: true,
  },
  items: {
    type: Array as PropType<any[]>,
    required: true,
  },
  loading: {
    type: Boolean,
    default: false,
  },
  itemsPerPage: {
    type: Number,
    default: 10,
  },
});

const currentPage = ref(1);

const pageCount = computed(() => {
  return Math.ceil(props.items.length / props.itemsPerPage);
});

</script>

<style scoped>
/* Scoped styles to ensure the table adheres to the design system */
:deep(.v-data-table) {
  background-color: var(--color-background-component);
  color: var(--color-text-primary);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
}
:deep(th) {
  background-color: var(--color-background-component-hover) !important;
  color: var(--color-text-secondary) !important;
  font-weight: 600 !important;
  text-transform: uppercase;
}
:deep(tr:hover) {
  background-color: var(--color-background-component-hover) !important;
}
:deep(.v-pagination .v-btn) {
    background-color: transparent !important;
}
:deep(.v-pagination .v-btn--active) {
    background-color: var(--color-primary) !important;
    color: var(--color-primary-text) !important;
}
</style>
