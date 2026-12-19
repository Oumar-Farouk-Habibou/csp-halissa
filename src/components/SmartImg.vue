<script setup>
import { ref, watch, computed } from 'vue'

const props = defineProps({ src: String, alt: String, label: String, eager: Boolean })
const failed = ref(false)
const modernOk = ref(true)
watch(() => props.src, () => { failed.value = false; modernOk.value = true })

const isRaster = computed(() => /\.(jpe?g|png)$/i.test(props.src || ''))
const base = computed(() => (props.src || '').replace(/\.(jpe?g|png)$/i, ''))
const onError = () => {
  if (modernOk.value && isRaster.value) modernOk.value = false
  else failed.value = true
}
</script>

<template>
  <div class="img-wrap">
    <picture v-if="!failed">
      <template v-if="isRaster && modernOk">
        <source :srcset="base + '.avif'" type="image/avif">
        <source :srcset="base + '.webp'" type="image/webp">
      </template>
      <img
        :src="src" :alt="alt" decoding="async"
        :loading="eager ? 'eager' : 'lazy'" :fetchpriority="eager ? 'high' : 'auto'"
        @error="onError"
      >
    </picture>
    <div v-else class="ph"><span>{{ label || alt }}</span></div>
  </div>
</template>