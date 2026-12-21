<script setup>
import {shallowRef,ref} from 'vue'
const props=defineProps(['strokes','armed','erase','width','color','scrolling'])
const emit=defineEmits(['change','activate'])
const active=shallowRef(),drawing=ref(false)
let pointer,box,points,rubbing,touch,pan,frame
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
 active.value=[...props.strokes,{points:points.length===1?[points[0],points[0]]:points.slice(),color:props.color,width:props.width}]
}
function start(e){
 if(drawing.value)return
 if(e.pointerType!=='pen'&&!props.armed){
   if(e.pointerType==='touch'&&props.scrolling){
     touch=e.pointerId
     pan={el:e.currentTarget.closest('.stage'),y:e.clientY}
     e.currentTarget.setPointerCapture(e.pointerId)
   }
   return
 }
 e.preventDefault()
 e.stopPropagation()
 touch=null
 pointer=e.pointerId
 e.currentTarget.setPointerCapture(pointer)
 box=e.currentTarget.getBoundingClientRect()
 rubbing=props.erase||e.button===5
 points=[]
 active.value=props.strokes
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
 if(e.pointerId===touch){touch=null;pan=null}
 if(!drawing.value||e.pointerId!==pointer)return
 e.stopPropagation()
 if(e.type==='pointerup')sample(e)
 cancelAnimationFrame(frame)
 render()
 drawing.value=false
 if(!rubbing||active.value.length!==props.strokes.length)emit('change',active.value)
 active.value=null
}
</script>
<template>
 <svg class="ink" :class="{armed}" viewBox="0 0 1280 720" @pointerdown="start" @pointermove="move" @pointerup="finish" @pointercancel="finish" @lostpointercapture="finish" @contextmenu.prevent>
  <g v-for="(s,i) in (active||strokes)" :key="i" :style="{color:s.color}">
   <polyline :points="s.points.join(' ')" stroke="currentColor" :stroke-width="s.width"/>
   <polyline :points="s.points.join(' ')" stroke="white" opacity=".75" :stroke-width="s.width*.3"/>
  </g>
 </svg>
</template>
