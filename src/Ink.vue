<script setup>
import {shallowRef,ref,onMounted,onUnmounted} from 'vue'
const props=defineProps(['strokes','armed','erase','width','color','scrolling'])
const emit=defineEmits(['change','activate'])
const active=shallowRef(),drawing=ref(false)
let pointer,box,points,rubbing,touch,pan,frame,captureEl,base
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
 active.value=[...(base||props.strokes),{points:points.length===1?[points[0],points[0]]:points.slice(),color:props.color,width:props.width}]
}
function start(e){
 let recovered
 if(drawing.value){
   // A missed pointerup (common after very short stylus strokes) must not swallow the next stroke.
   if(e.pointerId!==pointer&&!e.isPrimary)return
   recovered=finish(null)
 }
 if(e.pointerType!=='pen'&&!props.armed){
   if(e.pointerType==='touch'&&props.scrolling){
     touch=e.pointerId
     pan={el:e.currentTarget.closest('.stage'),y:e.clientY}
     try{e.currentTarget.setPointerCapture(e.pointerId)}catch{}
   }
   return
 }
 e.preventDefault()
 e.stopPropagation()
 touch=null
 pointer=e.pointerId
 captureEl=e.currentTarget
 try{captureEl.setPointerCapture(pointer)}catch{}
 box=captureEl.getBoundingClientRect()
 rubbing=props.erase||e.button===5
 points=[]
 base=recovered||props.strokes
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
 try{if(captureEl?.hasPointerCapture?.(pointer))captureEl.releasePointerCapture(pointer)}catch{}
 if(completed&&(!rubbing||completed.length!==props.strokes.length))emit('change',completed)
 active.value=null
 points=[]
 pointer=undefined
 captureEl=undefined
 base=undefined
 rubbing=false
 return completed
}
function blur(){if(drawing.value)finish(null)}
onMounted(()=>{
 window.addEventListener('pointerup',finish,true)
 window.addEventListener('pointercancel',finish,true)
 window.addEventListener('blur',blur)
})
onUnmounted(()=>{
 window.removeEventListener('pointerup',finish,true)
 window.removeEventListener('pointercancel',finish,true)
 window.removeEventListener('blur',blur)
})
</script>
<template>
 <svg class="ink" :class="{armed}" viewBox="0 0 1280 720" @pointerdown="start" @pointermove="move" @lostpointercapture="finish" @contextmenu.prevent>
  <g v-for="(s,i) in (active||strokes)" :key="i" :style="{color:s.color}">
   <polyline :points="s.points.join(' ')" stroke="currentColor" :stroke-width="s.width"/>
   <polyline :points="s.points.join(' ')" stroke="white" opacity=".75" :stroke-width="s.width*.3"/>
  </g>
 </svg>
</template>