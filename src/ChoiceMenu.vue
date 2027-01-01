<script setup>
import {computed,ref,useId,onBeforeUnmount} from 'vue'
import {ChevronDown,Check} from '@lucide/vue'

const props=defineProps({label:String,options:Array,caption:String})
const model=defineModel()
const emit=defineEmits(['open'])
const hasPopover=typeof HTMLElement.prototype.showPopover==='function'
const id=useId(),trigger=ref(),panel=ref(),open=ref(false),cursor=ref(0)
const selected=computed(()=>props.options.findIndex(o=>o.value===model.value))
const current=computed(()=>props.options[selected.value])

function place(){
 const menu=panel.value,box=trigger.value.getBoundingClientRect()
 if(!menu||!open.value)return
 const gap=6,edge=8
 const below=innerHeight-box.bottom-gap-edge,above=box.top-gap-edge
 const up=below<Math.min(menu.scrollHeight,260)&&above>below
 menu.style.maxHeight=Math.max(40,Math.min(340,up?above:below))+'px'
 menu.style.top=(up?box.top-gap-menu.offsetHeight:box.bottom+gap)+'px'
 menu.style.left=Math.max(edge,Math.min(innerWidth-edge-menu.offsetWidth,box.right-menu.offsetWidth))+'px'
}
function point(index){
 cursor.value=Math.max(0,Math.min(props.options.length-1,index))
 panel.value.children[cursor.value]?.scrollIntoView({block:'nearest'})
}
function onToggle(event){
 open.value=event.newState==='open'
 emit('open',open.value)
 panel.value.style.visibility='hidden'
 if(open.value)cursor.value=selected.value
 stopTracking()
}
function onScroll(e){
 if(e.target===document||e.target.contains(trigger.value))close()
}
function stopTracking(){
 window.removeEventListener('resize',place)
 window.removeEventListener('scroll',onScroll,true)
}
function positionMenu(){
 if(!open.value)return
 // beforetoggle 时浮层还没有尺寸，等进入顶层后再计算展开方向。
 place()
 panel.value.style.visibility='visible'
 point(selected.value)
 window.addEventListener('resize',place)
 window.addEventListener('scroll',onScroll,true)
}
function close(){
 if(open.value)panel.value.hidePopover()
}
function choose(index){
 model.value=props.options[index].value
 close()
}
function keys(e){
 if(e.key==='Tab'){close();return}
 const key=e.key
 if(!['ArrowDown','ArrowUp','Enter',' ','Home','End','Escape'].includes(key))return
 if(!open.value&&['Home','End','Escape'].includes(key))return
 e.stopPropagation()
 e.preventDefault()
 if(!open.value){panel.value.showPopover();return}
 if(key==='Escape')close()
 else if(key==='Enter'||key===' ')choose(cursor.value)
 else point(key==='Home'?0:key==='End'?props.options.length-1:cursor.value+(key==='ArrowDown'?1:-1))
}
onBeforeUnmount(()=>{
 close()
 stopTracking()
})
</script>
<template>
 <div class="choice">
  <select v-if="!hasPopover" class="choice-trigger" v-model="model" :aria-label="label" :title="label"
    @focus="emit('open',true)" @blur="emit('open',false)" @change="$event.target.blur()">
   <option v-for="opt in options" :key="opt.value" :value="opt.value">{{opt.label}} {{opt.detail}}</option>
  </select>
  <button v-else ref="trigger" type="button" class="choice-trigger" role="combobox" :aria-label="label" :title="label"
    :popovertarget="id" :aria-controls="id" :aria-expanded="open" aria-haspopup="listbox"
    :aria-activedescendant="open?id+'-'+cursor:undefined" @keydown="keys">
   <slot/><span>{{caption??current?.label}}</span><ChevronDown class="choice-arrow"/>
  </button>
  <div v-if="hasPopover" ref="panel" :id="id" class="choice-panel" popover="auto" role="listbox" :aria-label="label" @beforetoggle="onToggle" @toggle="positionMenu">
   <div v-for="(opt,i) in options" :id="id+'-'+i" :key="opt.value" role="option"
     :aria-selected="model===opt.value" :class="{pointed:cursor===i}" @mousedown.prevent
     @click="choose(i);trigger.blur()">
    <span>{{opt.label}}</span><small v-if="opt.detail">{{opt.detail}}</small><Check v-if="model===opt.value"/>
   </div>
  </div>
 </div>
</template>
