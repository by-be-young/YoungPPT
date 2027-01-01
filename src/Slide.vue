<script setup>
import {ref,onMounted,onUnmounted,watch,watchPostEffect} from 'vue'
import renderMathInElement from 'katex/contrib/auto-render'
import {prepareCues,showCue} from './cues.js'
import {timeline} from './teaching.js'
import {toneStyle} from './palette.js'
import {loadSvg,parseSvg,decorateSvg,measureSvgSteps,rememberSvgSteps} from './svg-flow.js'
import {REVIEW_SVG_ORDER} from './review-svg-order.js'
const props=defineProps(['page','accent','animated','step','deckId','active'])
const emit=defineEmits(['ready'])
const canvas=ref()
// 导图条目 .tree p 用 flex 居中。公式经 KaTeX 渲染后会拆成多个行内 span，
// 文本节点也会变成匿名 flex 项，导致公式与文字被排成多列。
// 渲染前先把条目内容收进单个行内容器，flex 只负责居中，内部仍按普通行内流排版。
const wrapTreeText=()=>{
  canvas.value.querySelectorAll('.tree p').forEach(p=>{
    if(p.childElementCount===1&&p.firstElementChild.classList.contains('tree-text'))return
    const text=document.createElement('span')
    text.className='tree-text'
    while(p.firstChild)text.appendChild(p.firstChild)
    p.appendChild(text)
  })
}
const renderMath=()=>{
  if(!canvas.value)return
  wrapTreeText()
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
  if(canvas.value)prepareCues(canvas.value,props.page.teaching?.cues)
})

/** 每页最多一个图解。复用阅读器的时间线，回退也按同一位置隐藏。 */
function applyStages(){
  if(!canvas.value)return
  const current=props.animated?Number(props.step)||1:Infinity
  const box=canvas.value.querySelector('.svg-box[data-svg-src]')
  const plan=timeline(props.page,Number(box?.dataset.svgSteps)||0)
  const cue=props.page.teaching?.cues?.find(c=>plan.text.get(c.at)===current)
  canvas.value.querySelectorAll('[data-step]:not(.page-art)').forEach(el=>{
    el.classList.toggle('pending',plan.text.get(Number(el.dataset.step))>current)
  })
  canvas.value.querySelector('.page-art')?.classList.toggle('pending',plan.art>current)
  box?.querySelectorAll('.svg-part').forEach(part=>{
    part.classList.toggle('svg-pending',plan.svg[Number(part.dataset.svgStep)-1]>current)
  })
  showCue(canvas.value,cue)
}
watchPostEffect(()=>{
  props.page.html
  props.animated
  props.step
  applyStages()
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
function pageKey(){return (props.deckId||'')+':'+(props.page?.file||'')}
function recordReady(svgCount){
  emit('ready',{key:pageKey(),svgCount})
}
function svgOrder(src){
  if(props.page.teaching?.svg)return props.page.teaching.svg
  const file=src.split('/').pop()
  return props.deckId==='review'?REVIEW_SVG_ORDER[file]:null
}
watch([()=>props.page.html,()=>props.animated,()=>props.active,()=>canvas.value],()=>{
  const run=++svgRun
  if(!canvas.value)return
  if(!props.animated){
    restoreSvgs()
    if(props.active!==true)return
    const imgs=[...canvas.value.querySelectorAll('figure img[src$=".svg"]')]
    if(!imgs.length){recordReady(0);return}
    Promise.all(imgs.map(img=>{
      const src=img.getAttribute('src')||''
      const key=pageKey()+':'+src
      return measureSvgSteps(src,svgOrder(src),key).catch(()=>0)
    })).then(counts=>{
      if(run!==svgRun)return
      recordReady(counts.reduce((a,b)=>a+b,0))
    })
    return
  }
  restoreSvgs()
  if(props.active===false)return
  const imgs=[...canvas.value.querySelectorAll('figure img[src$=".svg"]')]
  if(!imgs.length){
    applyStages()
    recordReady(0)
    return
  }
  Promise.all(imgs.map(async img=>{
    const src=img.getAttribute('src')
    if(!src)return 0
    try{
      const text=await loadSvg(src)
      if(run!==svgRun||!img.isConnected)return 0
      const svg=parseSvg(text)
      const box=document.createElement('span')
      box.className='svg-box'
      box.dataset.svgSrc=src
      box.dataset.svgAlt=img.getAttribute('alt')||''
      box.setAttribute('role','img')
      box.setAttribute('aria-label',box.dataset.svgAlt)
      box.appendChild(svg)
      img.replaceWith(box)
      const k=decorateSvg(svg,svgOrder(src))||0
      box.dataset.svgSteps=String(k)
      rememberSvgSteps(pageKey()+':'+src,k)
      svg.querySelectorAll('.svg-part').forEach(part=>part.classList.add('svg-pending'))
      return k
    }catch{return 0}
  })).then(counts=>{
    if(run!==svgRun)return
    applyStages()
    recordReady(counts.reduce((a,b)=>a+b,0))
  })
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
