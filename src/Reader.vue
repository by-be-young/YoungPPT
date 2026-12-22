<script setup>
import {ref,computed,onMounted,onUnmounted,nextTick,watch} from 'vue'
import {ChevronLeft,ChevronRight,ArrowLeft,PanelLeft,Pin,PinOff,Maximize,Minimize,Presentation,Rows2,WandSparkles,X} from '@lucide/vue'
import Slide from './Slide.vue'
import {recent,pinned,mode,animate,animationMode} from './data'
import './reader.css'
import Ink from './Ink.vue'
import {colors,useInk} from './ink'
import {PenLine,Eraser,Undo2,Trash2,Save,Download} from '@lucide/vue'

const props=defineProps(['deck','url'])
const deck=props.deck
const total=deck.pages.length
const clamp=n=>Math.max(1,Math.min(total,Math.floor(Number(n))||1))
const page=ref(clamp(props.url.split('/')[2]))
const file=computed(()=>deck.pages[page.value-1].file)
const {palette,armed,color,erase,width,message,strokes,dirty,update,undo,save,download}=useInk(deck)
function selectPen(c){
 color.value=c
 erase.value=false
 armed.value=true
}
const stage=ref(),reader=ref(),toc=ref()
const scrolling=computed(()=>mode.value==='scroll')
const step=ref(1)
const quiet=ref(false)
const steps=computed(()=>scrolling.value||!animate.value?1:deck.pages[page.value-1].steps)
const playing=computed(()=>animate.value&&!scrolling.value&&!quiet.value)
watch([page,mode,animationMode],()=>{step.value=1;quiet.value=false},{flush:'sync'})
watch([page,step,animationMode,mode,armed],(_,__,cleanup)=>{
 if(animationMode.value!=='auto'||step.value>=steps.value||armed.value)return
 const timer=setTimeout(()=>step.value++,1250)
 cleanup(()=>clearTimeout(timer))
},{immediate:true})
function advance(){
 if(step.value<steps.value)step.value++
 else go(page.value+1)
}
const open=ref(pinned.value)
const full=ref(false)
const visible=computed(()=>deck.pages.map((p,i)=>({...p,n:i+1})).filter(p=>scrolling.value||p.n===page.value))
function locateToc(){
 const nav=toc.value,cur=nav?.querySelector('.current')
 if(!nav||!cur)return
 const box=nav.getBoundingClientRect(),item=cur.getBoundingClientRect()
 nav.scrollTop=Math.max(0,nav.scrollTop+item.top-box.top-(nav.clientHeight-item.height)/2)
}
function remember(){
 recent.value[deck.id]={page:page.value,time:Date.now(),edition:deck.edition}
 history.replaceState(null,'','#/'+deck.id+'/'+page.value)
 locateToc()
}
watch(open,opened=>{if(opened)nextTick(locateToc)})
function align(){
 if(!stage.value)return
 if(scrolling.value){
   const el=stage.value.children[page.value-1]
   if(el)stage.value.scrollTop=el.offsetTop-(stage.value.clientHeight-el.offsetHeight)/2
 }else stage.value.scrollTop=0
}
function go(n,close=true){
 quiet.value=false
 page.value=clamp(n)
 if(close&&!pinned.value)open.value=false
 nextTick(align)
}
function previous(){
 const target=clamp(page.value-1)
 if(target===page.value)return
 page.value=target
 quiet.value=true
 step.value=steps.value
 if(!pinned.value)open.value=false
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
 if(dirty.value&&!confirm('还有未保存的笔迹。确定放弃改动并退出吗？'))return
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
   if(palette.value)palette.value=false
   else if(full.value)fullscreen()
   else if(open.value&&!pinned.value)open.value=false
   else exit()
   return
 }
 if(e.key===' '&&!e.target.closest('button')){e.preventDefault();advance();return}
 const targets={ArrowLeft:page.value-1,ArrowUp:page.value-1,PageUp:page.value-1,ArrowRight:page.value+1,ArrowDown:page.value+1,PageDown:page.value+1,Home:1,End:total}
 if(Object.hasOwn(targets,e.key)){e.preventDefault();go(targets[e.key])}
 if(e.key.toLowerCase()==='f')fullscreen()
}
let swipe
function start(e){
 swipe=null
 if(scrolling.value||armed.value||!e.isPrimary||e.button!==0||e.pointerType==='pen'||!e.target.closest('.slide'))return
 swipe={id:e.pointerId,x:e.clientX,y:e.clientY}
}
function end(e){
 if(!swipe||swipe.id!==e.pointerId||armed.value)return
 const dx=e.clientX-swipe.x,dy=e.clientY-swipe.y
 swipe=null
 if(Math.hypot(dx,dy)<10)advance()
 else if(e.pointerType==='touch'&&Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy))go(page.value+(dx<0?1:-1))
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
  <label v-if="!scrolling" class="animation-mode"><WandSparkles/>
    <select aria-label="动画模式" v-model="animationMode" @change="$event.target.blur()">
     <option value="click">点击分步</option><option value="auto">自动播放</option><option value="off">关闭动画</option>
    </select>
  </label>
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
  <div class="stage" ref="stage" :class="{continuous:scrolling}" @scroll.passive="track" @pointerdown="start" @pointerup="end" @pointercancel="swipe=null">
    <Slide v-for="p in visible" :key="p.file" :page="p" :accent="deck.accent" :animated="playing" :step="step" :data-page="p.n">
      <Ink :strokes="strokes[p.file]||[]" :armed="armed" :erase="erase" :width="width" :color="color" :scrolling="scrolling" @change="update(p.file,$event)" @activate="swipe=null;page=p.n"/>
    </Slide>
  </div>
 </div>
 <footer class="controls">
  <button v-if="!scrolling" class="progress" :disabled="page===total&&step===steps" @click="advance" aria-live="polite">
    <span v-if="steps>1">{{step}} / {{steps}} 步</span>
    {{step<steps?'下一步':page===total?'已结束':'翻页'}}<ChevronRight v-if="page<total||step<steps"/>
  </button>
  <button class="icon" title="上一页" :disabled="page===1" @click="previous"><ChevronLeft/></button>
  <label><input aria-label="页码" type="number" min="1" :max="total" :value="page" @change="go($event.target.value);$event.target.value=page" @keydown.enter="$event.target.blur()"> / {{total}}</label>
  <button class="icon" title="下一页" :disabled="page===total" @click="go(page+1)"><ChevronRight/></button>
  <button class="tool brush" :class="{active:palette||armed}" title="批注工具" @click="palette=!palette"><PenLine/><span>批注</span>{{dirty?'•':''}}</button>
  <div v-if="palette" class="palette">
    <div>
     <button class="icon" :class="{active:armed&&!erase}" title="鼠标或手指书写" @click="armed=!armed||erase;erase=false"><PenLine/></button>
     <button v-for="(c,i) in colors" :key="c" :title="['红色','黄色','绿色','蓝色','紫色'][i]" class="swatch" :class="{picked:c===color&&!erase}" :style="{background:c}" @click="selectPen(c)"></button>
     <input v-model.number="width" aria-label="笔迹粗细" type="range" min="2" max="14">
     <button class="icon" :class="{active:erase}" title="橡皮擦" @click="erase=!erase;armed=true"><Eraser/></button>
     <button class="icon" title="撤销" @click="undo(file)"><Undo2/></button>
     <button class="icon" title="清空本页" @click="update(file,[])"><Trash2/></button>
     <button class="icon" title="保存全部笔迹到本地" @click="save"><Save/></button>
     <button class="icon" title="导出本页笔迹 SVG" @click="download(file)"><Download/></button>
     <button class="icon" title="收起并恢复手势" @click="palette=armed=erase=false"><X/></button>
    </div>
    <p>手写笔直接书写 · {{armed?(erase?'整笔擦除':'鼠标与手指可写'):'鼠标与手指浏览'}} · {{dirty?'改动未保存':'本机笔迹'}}</p>
  </div>
  <div class="message" v-if="message" role="status">{{message}}</div>
 </footer>
</div>
</template>
