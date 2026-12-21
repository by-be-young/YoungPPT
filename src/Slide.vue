<script setup>
import {ref,onMounted,onUnmounted} from 'vue'
defineProps(['page','accent','animated'])
const container=ref()
const scale=ref(0)
const observer=new ResizeObserver(([entry])=>scale.value=entry.contentRect.width/1280)
onMounted(()=>observer.observe(container.value))
onUnmounted(()=>observer.disconnect())
</script>
<template>
  <div class="slide" ref="container">
    <div class="canvas" :class="{animated}" :style="{'--accent':accent, transform:'scale('+scale+')'}" v-html="page.html"></div>
    <slot/>
  </div>
</template>
