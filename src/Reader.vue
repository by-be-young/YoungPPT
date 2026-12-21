<script setup>
import {ref,computed,onMounted,onUnmounted,nextTick,watch} from 'vue'
import {ChevronLeft,ChevronRight,ArrowLeft,PanelLeft,Pin,PinOff,Maximize,Minimize,Presentation,Rows2,WandSparkles,X} from '@lucide/vue'
import Slide from './Slide.vue'
import {recent,pinned,mode,animate} from './data'
import './reader.css'

const props=defineProps(['deck','url'])
const deck=props.deck
const total=deck.pages.length
const clamp=n=>Math.max(1,Math.min(total,Math.floor(Number(n))||1))
const page=ref(clamp(props.url.split('/')[2]))
const stage=ref(),reader=ref(),toc=ref()
const scrolling=computed(()=>mode.value==='scroll')
const open=ref(pinned.value)
const full=ref(false)
const visible=computed(()=>deck.pages.map((p,i)=>({...p,n:i+1})).filter(p=>scrolling.value||p.n===page.value))
function remember(){
 recent.value[deck.id]={page:page.value,time:Date.now()}
 history.replaceState(null,'','#/'+deck.id+'/'+page.value)
 toc.value?.querySelector('.current')?.scrollIntoView({block:'nearest'})
}
function align(){
 if(!stage.value)return
 if(scrolling.value){
   const el=stage.value.children[page.value-1]
   if(el)stage.value.scrollTop=el.offsetTop-(stage.value.clientHeight-el.offsetHeight)/2
 }else stage.value.scrollTop=0
}
function go(n,close=true){
 page.value=clamp(n)
 if(close&&!pinned.value)open.value=false
 nextTick(align)
}
function track(){
 if(!scrolling.value)return
 const box=stage.value
 let distance=Infinity,best=1
 Array.from(box.children).forEach((el,i)=>{
   const d=Math.abs(el.offsetTop+el.offsetHeight/2-box.scrollTop-box.clientHeight/2)
   if(d<distance){distance=d;best=i+1}
 })
 page.value=best
}
function togglePin(){
 pinned.value=!pinned.value
 open.value=true
}
function toggleMenu(){
 if(open.value)pinned.value=false
 open.value=!open.value
}
function exit(){
 if(document.fullscreenElement)document.exitFullscreen().catch(()=>{})
 location.hash=''
}
function onFull(){full.value=!!document.fullscreenElement}
async function fullscreen(){
 if(full.value){
   if(document.fullscreenElement)await document.exitFullscreen()
   full.value=false
 }else{
   try{await reader.value.requestFullscreen();await screen.orientation.lock('landscape')}catch{}
   full.value=true
 }
}
function keys(e){
 if(e.ctrlKey||e.metaKey||e.altKey||e.target.matches('input,select'))return
 if(e.key==='Escape'){
   if(full.value)fullscreen()
   else if(open.value&&!pinned.value)open.value=false
   else exit()
   return
 }
 if(e.key===' '&&e.target.closest('button'))return
 const targets={ArrowLeft:page.value-1,ArrowUp:page.value-1,PageUp:page.value-1,ArrowRight:page.value+1,ArrowDown:page.value+1,PageDown:page.value+1,' ':page.value+1,Home:1,End:total}
 if(Object.hasOwn(targets,e.key)){e.preventDefault();go(targets[e.key])}
 if(e.key.toLowerCase()==='f')fullscreen()
}
let swipe
function start(e){
 if(!scrolling.value&&e.pointerType==='touch')swipe=[e.clientX,e.clientY]
}
function end(e){
 if(!swipe||e.pointerType!=='touch')return
 const dx=e.clientX-swipe[0],dy=e.clientY-swipe[1]
 if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy))go(page.value+(dx<0?1:-1))
 swipe=null
}
const observer=new ResizeObserver(align)
watch(page,remember,{flush:'post'})
watch(()=>props.url,url=>go(url.split('/')[2]))
watch(mode,()=>nextTick(align))
onMounted(()=>{
 document.body.style.overflow='hidden'
 window.addEventListener('keydown',keys)
 document.addEventListener('fullscreenchange',onFull)
 observer.observe(stage.value)
 remember()
 align()
})
onUnmounted(()=>{
 observer.disconnect()
 document.body.style.overflow=''
 window.removeEventListener('keydown',keys)
 document.removeEventListener('fullscreenchange',onFull)
})
</script>
<template>
<div class="reader" ref="reader" :class="{full}">
 <header class="reader-top">
  <button class="icon" title="返回文稿库" @click="exit"><ArrowLeft/></button>
  <button class="icon" title="页面目录" :class="{active:open}" @click="toggleMenu"><PanelLeft/></button>
  <h2>{{deck.title}}</h2>
  <div class="grow"></div>
  <button class="tool" :title="scrolling?'切换单页演示':'切换连续阅读'" @click="mode=scrolling?'single':'scroll'">
   <Presentation v-if="scrolling"/><Rows2 v-else/><span>{{scrolling?'单页演示':'连续阅读'}}</span>
  </button>
  <button class="tool" :class="{active:animate}" :title="animate?'关闭动画':'开启动画'" @click="animate=!animate"><WandSparkles/><span>动画{{animate?'开':'关'}}</span></button>
  <button class="icon" :title="full?'退出全屏':'全屏演示'" @click="fullscreen"><Minimize v-if="full"/><Maximize v-else/></button>
 </header>
 <div class="reader-body">
  <div class="veil" v-if="open&&!pinned" @click="open=false"></div>
  <aside class="toc" v-if="open" :class="{floating:!pinned}">
   <header>页面目录<div class="grow"></div><button class="icon" :title="pinned?'取消固定':'固定目录'" @click="togglePin"><PinOff v-if="pinned"/><Pin v-else/></button><button class="icon" title="关闭目录" @click="toggleMenu"><X/></button></header>
   <nav ref="toc">
    <button v-for="(p,i) in deck.pages" :key="p.file" :class="{current:page===i+1}" @click="go(i+1)">
     <Slide :page="p" :accent="deck.accent"/><span>{{i+1}}　{{p.title}}</span>
    </button>
   </nav>
  </aside>
  <div class="stage" ref="stage" :class="{continuous:scrolling}" @scroll.passive="track" @pointerdown="start" @pointerup="end">
    <Slide v-for="p in visible" :key="p.file" :page="p" :accent="deck.accent" :animated="animate&&page===p.n" :data-page="p.n"/>
  </div>
 </div>
 <footer class="controls">
  <button class="icon" title="上一页" :disabled="page===1" @click="go(page-1)"><ChevronLeft/></button>
  <label><input aria-label="页码" type="number" min="1" :max="total" :value="page" @change="go($event.target.value);$event.target.value=page" @keydown.enter="$event.target.blur()"> / {{total}}</label>
  <button class="icon" title="下一页" :disabled="page===total" @click="go(page+1)"><ChevronRight/></button>
 </footer>
</div>
</template>
