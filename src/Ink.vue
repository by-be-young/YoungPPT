<script setup>
import {shallowRef,ref,onMounted,onUnmounted,watch} from 'vue'
const props=defineProps(['strokes','armed','erase','width','color','scrolling'])
const emit=defineEmits(['change','activate'])
const active=shallowRef(),drawing=ref(false),surface=ref(null)
let pointer,box,points,rubbing,touch,pan,frame,captureEl,base,latest,lastPointerType
watch(()=>props.strokes,v=>{latest=v||[]},{immediate:true,flush:'sync'})
const point=e=>[Math.round((e.clientX-box.left)*1280/box.width),Math.round((e.clientY-box.top)*720/box.height)]
function distance([x,y],[ax,ay],[bx,by]){
 const dx=bx-ax,dy=by-ay
 const t=Math.max(0,Math.min(1,((x-ax)*dx+(y-ay)*dy)/(dx*dx+dy*dy||1)))
 return Math.hypot(x-ax-t*dx,y-ay-t*dy)
}
function sample(e){
 const xy=point(e)
 if(rubbing){
   active.value=active.value.filter(s=>!s.points.some((b,i,list)=>distance(xy,list[i-1]||b,b)<18+s.width/2))
 }else{
   const last=points.at(-1)
   if(!last||xy[0]!==last[0]||xy[1]!==last[1])points.push(xy)
   if(!frame)frame=requestAnimationFrame(render)
 }
}
function render(){
 frame=0
 if(!drawing.value||rubbing)return
 active.value=[...(base||latest||[]),{points:points.length===1?[points[0],points[0]]:points.slice(),color:props.color,width:props.width}]
}
function start(e){
 lastPointerType=e.pointerType
 if(e.pointerType!=='pen'&&!props.armed){
   if(e.pointerType==='touch'&&props.scrolling&&!drawing.value){
     touch=e.pointerId
     pan={el:e.currentTarget.closest('.stage'),y:e.clientY}
     try{e.currentTarget.setPointerCapture(e.pointerId)}catch{}
   }
   return
 }
 if(drawing.value&&e.pointerId!==pointer&&!e.isPrimary&&e.pointerType!=='pen')return
 e.preventDefault()
 e.stopPropagation()
 // 短笔画可能丢失 pointerup：新一笔按下时先收尾上一笔，再无条件开始本笔。
 const recovered=drawing.value?finish(null):undefined
 touch=null
 pointer=e.pointerId
 captureEl=e.currentTarget
 try{captureEl.setPointerCapture(pointer)}catch{}
 box=captureEl.getBoundingClientRect()
 rubbing=props.erase||e.button===5
 points=[]
 base=recovered||latest||[]
 active.value=base
 drawing.value=true
 emit('activate')
 sample(e)
}
function move(e){
 if(e.pointerId===touch&&pan){
   pan.el.scrollTop+=pan.y-e.clientY
   pan.y=e.clientY
 }
 if(!drawing.value||e.pointerId!==pointer)return
 const events=e.getCoalescedEvents?.()
 for(const event of events?.length?events:[e])sample(event)
}
function finish(e){
 if(e&&e.pointerId===touch){touch=null;pan=null}
 if(!drawing.value)return
 if(e&&e.pointerId!==pointer)return
 e?.stopPropagation()
 if(e?.type==='pointerup')sample(e)
 if(frame){cancelAnimationFrame(frame);frame=0}
 render()
 const completed=active.value
 drawing.value=false
 const previous=base||latest||[]
 if(completed&&(!rubbing||completed.length!==previous.length)){
   latest=completed
   emit('change',completed)
 }
 active.value=null
 points=[]
 pointer=undefined
 captureEl=undefined
 base=undefined
 rubbing=false
 return completed
}
function blur(){if(drawing.value)finish(null)}
// iOS/iPadOS 的 Scribble 会吞掉紧接短笔画后的手写笔输入；在书写表面阻止 touch 默认行为可避免。
function guardTouch(e){
 const current=e.changedTouches?.[0]||e.touches?.[0]
 const type=current?.touchType
 const pen=type==='stylus'||type==='pen'||(!type&&lastPointerType==='pen')
 if(props.scrolling&&!props.armed&&!pen&&!drawing.value)return
 if(e.cancelable)e.preventDefault()
}
onMounted(()=>{
 window.addEventListener('pointerup',finish,true)
 window.addEventListener('pointercancel',finish,true)
 window.addEventListener('blur',blur)
 surface.value?.addEventListener('touchstart',guardTouch,{passive:false})
 surface.value?.addEventListener('touchmove',guardTouch,{passive:false})
})
onUnmounted(()=>{
 window.removeEventListener('pointerup',finish,true)
 window.removeEventListener('pointercancel',finish,true)
 window.removeEventListener('blur',blur)
 surface.value?.removeEventListener('touchstart',guardTouch)
 surface.value?.removeEventListener('touchmove',guardTouch)
})
</script>
<template>
 <svg ref="surface" class="ink" :class="{armed}" viewBox="0 0 1280 720" @pointerdown="start" @pointermove="move" @contextmenu.prevent>
  <g v-for="(s,i) in (active||strokes)" :key="i" :style="{color:s.color}">
   <polyline :points="s.points.join(' ')" stroke="currentColor" :stroke-width="s.width"/>
   <polyline :points="s.points.join(' ')" stroke="white" opacity=".75" :stroke-width="s.width*.3"/>
  </g>
 </svg>
</template>