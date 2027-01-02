<script setup>
import {ref,reactive,computed,onMounted,onUnmounted,nextTick,watch} from 'vue'
import {ChevronLeft,ChevronRight,ArrowLeft,PanelLeft,Pin,PinOff,Maximize,Minimize,Presentation,Rows2,WandSparkles,Timer,X,StepBack,StepForward,ChevronsDownUp,ChevronsUpDown} from '@lucide/vue'
import ChoiceMenu from './ChoiceMenu.vue'
import Slide from './Slide.vue'
import {recent,pinned,mode,animate,animationMode,playbackRate,animationOptions,speedOptions,tocView} from './data'
import {timeline} from './teaching.js'
import {buildOutline} from './outline.js'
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
const choosing=ref(false)
const settled=ref(false)
const readyTotals=reactive({})
const pageMeta=computed(()=>deck.pages[page.value-1])
const pageKey=computed(()=>deck.id+':'+pageMeta.value.file)
const outline=computed(()=>buildOutline(deck))
const chapterCount=computed(()=>outline.value.filter(part=>part.kind==='chapter').length)
const collapsedParts=reactive(new Set())
const collapsedPoints=reactive(new Set())
const allCollapsed=computed(()=>outline.value.length>0&&outline.value.every(part=>collapsedParts.has(part.key)))
function togglePart(key){collapsedParts.has(key)?collapsedParts.delete(key):collapsedParts.add(key)}
function togglePoints(n){collapsedPoints.has(n)?collapsedPoints.delete(n):collapsedPoints.add(n)}
function revealCurrent(){
 if(tocView.value!=='outline')return
 const part=outline.value.find(part=>part.page===page.value||part.pages.some(p=>p.n===page.value))
 if(part&&collapsedParts.has(part.key))collapsedParts.delete(part.key)
}
function openPart(part){
 collapsedParts.delete(part.key)
 go(part.page)
}
function toggleAll(){
 if(allCollapsed.value){
  collapsedParts.clear()
  collapsedPoints.clear()
  nextTick(locateToc)
 }else{
  outline.value.forEach(part=>collapsedParts.add(part.key))
  if(toc.value)toc.value.scrollTop=0
 }
}
const pageReady=computed(()=>scrolling.value||!animate.value||(!pageMeta.value.hasSvg&&!pageMeta.value.hasArt)||readyTotals[pageKey.value]!=null)
const sequence=computed(()=>timeline(pageMeta.value,readyTotals[pageKey.value]??0))
const steps=computed(()=>scrolling.value||!animate.value?1:sequence.value.total)
const playing=computed(()=>animate.value&&!scrolling.value&&!settled.value)
const menuOpen=ref(false),menuPos=ref({x:0,y:0})
const canBackStep=computed(()=>!scrolling.value&&pageReady.value&&step.value>1)
const canForwardStep=computed(()=>scrolling.value?page.value<total:pageReady.value&&(step.value<steps.value||page.value<total))
function onReady({key,svgCount}){
 if(key&&Number.isFinite(svgCount))readyTotals[key]=svgCount
}
watch([page,mode,animationMode],()=>{step.value=1;quiet.value=false;settled.value=false},{flush:'sync'})
watch(steps,total=>{
 if(settled.value)step.value=total
 else if(step.value>total)step.value=total
})
watch([page,step,animationMode,mode,armed,quiet,pageReady,choosing,playbackRate],(_,__,cleanup)=>{
 if(!pageReady.value||animationMode.value!=='auto'||step.value>=steps.value||armed.value||quiet.value||choosing.value)return
 const delay=sequence.value.delays[step.value-1]/playbackRate.value
 const timer=setTimeout(()=>step.value++,delay)
 cleanup(()=>clearTimeout(timer))
},{immediate:true})
function advance(){
 if(!pageReady.value)return
 quiet.value=false
 if(step.value<steps.value)step.value++
 else go(page.value+1)
}
const open=ref(pinned.value)
const full=ref(false)
const chrome=ref(true)
let chromeTimer=null
const visible=computed(()=>deck.pages.map((p,i)=>({...p,n:i+1})).filter(p=>scrolling.value||p.n===page.value))
watch(open,opened=>{
 if(opened)nextTick(()=>{revealCurrent();locateToc()})
})
watch(tocView,()=>{
 if(open.value&&!full.value)nextTick(()=>{revealCurrent();locateToc()})
})
function clearChromeTimer(){clearTimeout(chromeTimer);chromeTimer=null}
function scheduleChromeHide(){
 clearChromeTimer()
 if(!full.value||!chrome.value||palette.value||menuOpen.value||choosing.value)return
 chromeTimer=setTimeout(()=>{if(full.value&&!palette.value&&!menuOpen.value)chrome.value=false},3500)
}
function showChrome(){
 if(!full.value)return
 chrome.value=true
 scheduleChromeHide()
}
function hideChrome(){clearChromeTimer();chrome.value=false}
function backgroundClick(e){
 if(!full.value||e.target!==stage.value||suppressClick)return
 if(chrome.value)hideChrome()
 else showChrome()
}
function locateToc(){
 const nav=toc.value,cur=nav?.querySelector('button.current')
 if(!nav||!cur)return
 const box=nav.getBoundingClientRect(),item=cur.getBoundingClientRect()
 if(!item.width||!item.height)return
 nav.scrollTop=Math.max(0,nav.scrollTop+item.top-box.top-(nav.clientHeight-item.height)/2)
}
function remember(){
 recent.value[deck.id]={page:page.value,time:Date.now(),edition:deck.edition}
 history.replaceState(null,'','#/'+deck.id+'/'+page.value)
 revealCurrent()
 nextTick(locateToc)
}
function align(){
 if(!stage.value)return
 if(scrolling.value){
   const el=stage.value.children[page.value-1]
   if(el)stage.value.scrollTop=el.offsetTop-(stage.value.clientHeight-el.offsetHeight)/2
 }else stage.value.scrollTop=0
}
function go(n,close=true){
 quiet.value=false
 settled.value=false
 page.value=clamp(n)
 if(close&&!pinned.value)open.value=false
 nextTick(align)
}
function previous(){
 const target=clamp(page.value-1)
 if(target===page.value)return
 page.value=target
 quiet.value=true
 settled.value=true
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
function closeMenu(){menuOpen.value=false}
watch([palette,menuOpen,choosing],()=>{if(full.value&&chrome.value)scheduleChromeHide()})
function openMenuAt(x,y){
 const w=Math.min(220,innerWidth-16),h=Math.min(286,innerHeight-16)
 menuPos.value={x:Math.max(8,Math.min(x,innerWidth-w-8)),y:Math.max(8,Math.min(y,innerHeight-h-8))}
 menuOpen.value=true
}
function contextMenu(e){
 if(e.target.closest('input,.ctx-menu,.choice'))return
 e.preventDefault()
 const touch=press
 cancelPress()
 if(touch){
   swipe=null
   suppressNextClick()
   openMenuAt(touch.x,touch.y)
 }else openMenuAt(e.clientX,e.clientY)
}
function stepBack(){
 if(!canBackStep.value||!pageReady.value)return
 quiet.value=true
 step.value--
 closeMenu()
}
function stepForward(){
 if(!canForwardStep.value||!pageReady.value)return
 quiet.value=true
 if(scrolling.value||step.value>=steps.value)go(page.value+1)
 else step.value++
 closeMenu()
}
function prevPage(){closeMenu();if(page.value>1)previous()}
function nextPage(){closeMenu();if(page.value<total)go(page.value+1)}
function menuFull(){closeMenu();fullscreen()}
function exit(){
 closeMenu()
 if(dirty.value&&!confirm('还有未保存的笔迹。确定放弃改动并退出吗？'))return
 if(document.fullscreenElement)document.exitFullscreen().catch(()=>{})
 location.hash=''
}
function onFull(){full.value=!!document.fullscreenElement}
async function fullscreen(){
 clearChromeTimer()
 if(full.value){
   if(document.fullscreenElement)await document.exitFullscreen().catch(()=>{})
   full.value=false
 }else{
   try{await reader.value.requestFullscreen();await screen.orientation.lock('landscape')}catch{}
   full.value=true
 }
}
watch(full,isFull=>{
 clearChromeTimer()
 chrome.value=!isFull
 nextTick(()=>{align();if(!isFull)locateToc()})
})
function keys(e){
 if(choosing.value||e.ctrlKey||e.metaKey||e.altKey||e.target.matches('input,select'))return
 if(e.key==='Escape'){
   if(menuOpen.value)closeMenu()
   else if(palette.value)palette.value=false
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
let swipe,pressTimer=null,press=null,suppressClick=false,suppressTimer=null
function cancelPress(){clearTimeout(pressTimer);pressTimer=null;press=null}
function suppressNextClick(){
 suppressClick=true
 clearTimeout(suppressTimer)
 suppressTimer=setTimeout(()=>{suppressClick=false},800)
}
function start(e){
 swipe=null
 if(choosing.value)return
 if(e.pointerType==='touch'&&e.isPrimary&&!armed.value&&e.button===0&&e.target.closest('.stage')){
   cancelPress()
   press={id:e.pointerId,x:e.clientX,y:e.clientY}
   pressTimer=setTimeout(()=>{
     if(!press)return
     const pt=press
     cancelPress()
     suppressNextClick()
     try{navigator.vibrate?.(12)}catch{}
     openMenuAt(pt.x,pt.y)
   },500)
 }
 if(scrolling.value||armed.value||!e.isPrimary||e.button!==0||e.pointerType==='pen'||!e.target.closest('.slide'))return
 swipe={id:e.pointerId,x:e.clientX,y:e.clientY}
}
function move(e){
 if(press&&e.pointerId===press.id&&Math.hypot(e.clientX-press.x,e.clientY-press.y)>10)cancelPress()
}
function cancel(){cancelPress();swipe=null}
function end(e){
 cancelPress()
 if(suppressClick){
   swipe=null
   clearTimeout(suppressTimer)
   setTimeout(()=>{suppressClick=false},0)
   return
 }
 if(!swipe||swipe.id!==e.pointerId||armed.value)return
 const dx=e.clientX-swipe.x,dy=e.clientY-swipe.y
 swipe=null
 if(Math.hypot(dx,dy)<10)advance()
 else if(e.pointerType==='touch'&&Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy))go(page.value+(dx<0?1:-1))
}
const observer=new ResizeObserver(align)
watch(page,remember,{flush:'post'})
watch(page,()=>{if(menuOpen.value)closeMenu()},{flush:'post'})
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
 cancelPress()
 clearTimeout(suppressTimer)
 clearChromeTimer()
 observer.disconnect()
 document.body.style.overflow=''
 window.removeEventListener('keydown',keys)
 document.removeEventListener('fullscreenchange',onFull)
})
</script>
<template>
<div class="reader" ref="reader" :class="{full,chrome:!full||chrome}" @contextmenu="contextMenu">
 <header class="reader-top">
  <button class="icon" title="返回文稿库" @click="exit"><ArrowLeft/></button>
  <button v-if="!full" class="icon" title="页面目录" :class="{active:open}" @click="toggleMenu"><PanelLeft/></button>
  <h2>{{deck.title}}</h2>
  <div class="grow"></div>
  <button class="tool" :title="scrolling?'切换单页演示':'切换连续阅读'" @click="mode=scrolling?'single':'scroll'">
   <Presentation v-if="scrolling"/><Rows2 v-else/><span>{{scrolling?'单页演示':'连续阅读'}}</span>
  </button>
  <ChoiceMenu v-if="!scrolling" class="animation-mode" label="动画模式" v-model="animationMode" :options="animationOptions" @open="choosing=$event"><WandSparkles/></ChoiceMenu>
  <ChoiceMenu v-if="!scrolling&&animationMode==='auto'" class="speed" label="自动播放速度" v-model="playbackRate" :options="speedOptions" @open="choosing=$event"><Timer/></ChoiceMenu>
  <button class="icon" :title="full?'退出全屏':'全屏演示'" @click="fullscreen"><Minimize v-if="full"/><Maximize v-else/></button>
 </header>
 <div class="reader-body">
  <div class="veil" v-if="open&&!pinned&&!full" @click="open=false"></div>
  <aside class="toc" v-if="open&&!full" :class="{floating:!pinned,outline:tocView==='outline'}">
   <header>
    <div class="toc-tabs" role="group" aria-label="目录视图">
     <button type="button" class="toc-tab" :class="{active:tocView==='pages'}" :aria-pressed="tocView==='pages'" @click="tocView='pages'">页面目录</button>
     <button type="button" class="toc-tab" :class="{active:tocView==='outline'}" :aria-pressed="tocView==='outline'" @click="tocView='outline'">文字大纲</button>
    </div>
    <div class="grow"></div>
    <button class="icon" :title="pinned?'取消固定':'固定目录'" @click="togglePin"><PinOff v-if="pinned"/><Pin v-else/></button>
    <button class="icon" title="关闭目录" @click="toggleMenu"><X/></button>
   </header>
   <nav v-if="tocView==='pages'" ref="toc" class="toc-pages">
    <button v-for="(p,i) in deck.pages" :key="p.file" :class="{current:page===i+1}" @click="go(i+1)">
     <Slide :page="p" :accent="deck.accent"/><span>{{i+1}}　{{p.title}}</span>
    </button>
   </nav>
   <nav v-else ref="toc" class="toc-outline" aria-label="文字大纲">
    <div class="outline-tools">
     <span>{{chapterCount}} 章 · {{deck.pages.length}} 页</span>
     <button type="button" class="outline-all" @click="toggleAll"><ChevronsUpDown v-if="allCollapsed"/><ChevronsDownUp v-else/>{{allCollapsed?'展开全部':'收起全部'}}</button>
    </div>
    <section v-for="part in outline" :key="part.key" class="outline-part" :class="part.kind">
     <div class="outline-row outline-head">
      <button type="button" class="outline-twist" :aria-expanded="!collapsedParts.has(part.key)" :title="(collapsedParts.has(part.key)?'展开':'折叠')+'「'+part.label+'」'" @click="togglePart(part.key)"><ChevronRight/></button>
      <button type="button" class="outline-part-link" :class="{current:part.kind==='chapter'&&page===part.page}" :data-page="part.page" @click="openPart(part)">
       <span v-if="part.no" class="outline-no">{{part.no}}</span>
       <span class="outline-label">{{part.label}}</span>
      </button>
     </div>
     <ul v-show="!collapsedParts.has(part.key)" class="outline-pages">
      <li v-for="p in part.pages" :key="p.file" class="outline-item" :class="{current:page===p.n,open:!collapsedPoints.has(p.n)}">
       <div class="outline-row">
        <button v-if="p.points.length" type="button" class="outline-twist" :aria-expanded="!collapsedPoints.has(p.n)" :title="(collapsedPoints.has(p.n)?'展开':'折叠')+'「'+p.title+'」的要点'" @click="togglePoints(p.n)"><ChevronRight/></button>
        <span v-else class="outline-twist-space" aria-hidden="true"></span>
        <button type="button" class="outline-link" :class="{current:page===p.n}" :data-page="p.n" :aria-current="page===p.n?'page':undefined" :title="p.n+'　'+p.title" @click="go(p.n)">
         <span class="outline-label">{{p.display}}</span><span class="outline-page-no">{{p.n}}</span>
        </button>
       </div>
       <ul v-show="p.points.length&&!collapsedPoints.has(p.n)" class="outline-points">
        <li v-for="(pt,i) in p.points" :key="i"><button type="button" class="outline-point" :title="pt" @click="go(p.n)"><span>{{pt}}</span></button></li>
       </ul>
      </li>
     </ul>
    </section>
   </nav>
  </aside>
  <div class="stage" ref="stage" :class="{continuous:scrolling}" @scroll.passive="track" @pointerdown="start" @pointermove="move" @pointerup="end" @pointercancel="cancel" @click="backgroundClick">
    <Slide v-for="p in visible" :key="p.file" :page="p" :accent="deck.accent" :animated="playing" :step="step" :deck-id="deck.id" :active="!scrolling&&p.n===page" :data-page="p.n" @ready="onReady">
      <Ink :strokes="strokes[p.file]||[]" :armed="armed" :erase="erase" :width="width" :color="color" :scrolling="scrolling" @change="update(p.file,$event)" @activate="swipe=null;page=p.n"/>
    </Slide>
  </div>
 </div>
 <footer class="controls">
  <button v-if="!scrolling" class="progress" :disabled="!pageReady||(page===total&&step===steps)" @click="advance" aria-live="polite">
    <template v-if="!pageReady">图解准备中…</template>
    <template v-else>
      <span v-if="steps>1">{{step}} / {{steps}} 步</span>
      {{step<steps?'下一步':page===total?'已结束':'翻页'}}<ChevronRight v-if="page<total||step<steps"/>
    </template>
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
 <div v-if="menuOpen" class="ctx-mask" @pointerdown="closeMenu" @contextmenu.prevent.stop="closeMenu"></div>
 <div v-if="menuOpen" class="ctx-menu" role="menu" aria-label="页面操作" :style="{left:menuPos.x+'px',top:menuPos.y+'px'}" @contextmenu.prevent.stop>
  <button role="menuitem" :disabled="!canBackStep" @click="stepBack"><StepBack/><span>上一步</span></button>
  <button role="menuitem" :disabled="!canForwardStep" @click="stepForward"><StepForward/><span>下一步</span></button>
  <hr>
  <button role="menuitem" :disabled="page<=1" @click="prevPage"><ChevronLeft/><span>上一页</span></button>
  <button role="menuitem" :disabled="page>=total" @click="nextPage"><ChevronRight/><span>下一页</span></button>
  <button v-if="full" role="menuitem" @click="closeMenu();showChrome()"><PanelLeft/><span>显示导航栏</span></button>
  <button role="menuitem" @click="menuFull"><Minimize v-if="full"/><Maximize v-else/><span>{{full?'退出全屏':'全屏显示'}}</span></button>
 </div>
</div>
</template>
