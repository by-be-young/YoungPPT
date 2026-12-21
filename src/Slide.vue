<script setup>
import {ref,onMounted,onUnmounted,watchPostEffect} from 'vue'
const props=defineProps(['page','accent','animated','step'])
const canvas=ref()
watchPostEffect(()=>{
  const step=props.animated?props.step:Infinity
  canvas.value?.querySelectorAll('[data-step]').forEach(el=>{
    el.classList.toggle('pending',Number(el.dataset.step)>step)
  })
})
const container=ref()
const scale=ref(0)
const observer=new ResizeObserver(([entry])=>scale.value=entry.contentRect.width/1280)
onMounted(()=>observer.observe(container.value))
onUnmounted(()=>observer.disconnect())
</script>
<template>
  <div class="slide" ref="container">
    <div class="canvas" ref="canvas" :class="{animated}" :style="{'--accent':accent, transform:'scale('+scale+')'}" v-html="page.html"></div>
    <slot/>
  </div>
</template>
