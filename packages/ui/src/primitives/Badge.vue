<script setup lang="ts">
/**
 * Badge — status pill. The `status` prop accepts the domain's `PublishStatus`
 * values directly, so a project's lifecycle renders the same everywhere.
 */
import { computed } from 'vue'
import { badge, type BadgeVariants } from '../variants/badge'
import { cx } from '../cva'

const props = withDefaults(
  defineProps<{
    status?: BadgeVariants['status']
    size?: BadgeVariants['size']
  }>(),
  {},
)

const classes = computed(() => cx(badge({ status: props.status, size: props.size })))
</script>

<template>
  <span :class="classes">
    <slot />
  </span>
</template>
