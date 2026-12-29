<script setup>
import {ref,onMounted,onUnmounted,watch,watchPostEffect} from 'vue'
import renderMathInElement from 'katex/contrib/auto-render'
import {toneStyle} from './palette.js'
import {loadSvg,parseSvg,decorateSvg} from './svg-flow.js'
import {REVIEW_SVG_ORDER} from './review-svg-order.js'
const props=defineProps(['page','accent','animated','step','deckId'])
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
let svgRun=0
function restoreSvgs(){
  canvas.value?.querySelectorAll('.svg-box[data-svg-src]').forEach(box=>{
    const img=document.createElement('img')
    img.setAttribute('src',box.dataset.svgSrc)
    img.setAttribute('alt',box.dataset.svgAlt||'')
    box.replaceWith(img)
  })
}
watch([()=>props.page.html,()=>props.animated,()=>canvas.value],()=>{
  const run=++svgRun
  if(!props.animated||!canvas.value){
    if(!props.animated)restoreSvgs()
    return
  }
  restoreSvgs()
  const imgs=[...canvas.value.querySelectorAll('figure img[src$=".svg"]')]
  for(const img of imgs){
    const src=img.getAttribute('src')
    if(!src)continue
    loadSvg(src).then(text=>{
      if(run!==svgRun||!img.isConnected)return
      const svg=parseSvg(text)
      const box=document.createElement('span')
      box.className='svg-box'
      box.dataset.svgSrc=src
      box.dataset.svgAlt=img.getAttribute('alt')||''
      box.setAttribute('role','img')
      box.setAttribute('aria-label',img.getAttribute('alt')||'')
      box.appendChild(svg)
      img.replaceWith(box)
      const file=src.split('/').pop()
      const order=props.deckId==='review'?REVIEW_SVG_ORDER[file]:null
      decorateSvg(svg,order)
    }).catch(()=>{})
  }
},{flush:'post',immediate:true})
const container=ref()
const scale=ref(0)
const observer=new ResizeObserver(([entry])=>scale.value=entry.contentRect.width/1280)
onMounted(()=>observer.observe(container.value))
onUnmounted(()=>{svgRun++;observer.disconnect()})
</script>
<template>
  <div class="slide" ref="container" :data-tone="page.tone||'sage'">
    <div class="canvas" ref="canvas" :class="{animated}" :style="[toneStyle(page.tone),{transform:'scale('+scale+')'}]" v-html="page.html"></div>
    <slot/>
  </div>
</template>