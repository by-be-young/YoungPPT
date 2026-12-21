<script setup>
import {ref,onMounted,onUnmounted,watchPostEffect} from 'vue'
import renderMathInElement from 'katex/contrib/auto-render'
import {toneStyle} from './palette.js'
const props=defineProps(['page','accent','animated','step'])
const canvas=ref()
const renderMath=()=>{
  if(!canvas.value)return
  renderMathInElement(canvas.value,{
    delimiters:[
      {left:'\\(',right:'\\)',display:false},
      {left:'\\[',right:'\\]',display:true},
    ],
    throwOnError:false,
  })
}
watchPostEffect(()=>{
  // 读取 html 以在 v-html 替换节点后重新渲染公式
  const html=props.page.html
  if(html)renderMath()
})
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
  <div class="slide" ref="container" :data-tone="page.tone||'sage'">
    <div class="canvas" ref="canvas" :class="{animated}" :style="[toneStyle(page.tone),{transform:'scale('+scale+')'}]" v-html="page.html"></div>
    <slot/>
  </div>
</template>