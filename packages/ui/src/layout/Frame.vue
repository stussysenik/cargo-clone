<script setup lang="ts">
/**
 * Frame — a fixed-proportion media container with a slow reveal on hover.
 * Takes an `AspectRatio` from the domain directly, so the proportion a designer
 * picked in the editor is the proportion that renders. The `cover` slot fills it;
 * the default slot overlays (captions, hover chrome).
 */
import { computed } from 'vue'
import { AspectRatio, type AspectRatio as Ratio } from '@cargo/domain'

const props = withDefaults(
  defineProps<{
    ratio?: Ratio
    radius?: 'none' | 'sm' | 'md' | 'lg'
  }>(),
  { ratio: () => AspectRatio.preset('photo'), radius: 'sm' },
)

const style = computed(() => ({ aspectRatio: AspectRatio.toCss(props.ratio) }))
</script>

<template>
  <figure class="frame group m-0" :class="`rounded-${radius}`" :style="style">
    <div class="absolute-fill will-move group-hover:scale-[1.03]">
      <slot name="cover" />
    </div>
    <figcaption class="absolute inset-x-0 bottom-0 p-4 z-raised">
      <slot />
    </figcaption>
  </figure>
</template>
