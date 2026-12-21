import {ref,shallowRef,onUnmounted} from 'vue'

// Block synthetic pen clicks before they can focus or activate any controls.
export function isolatePen(){
 let lastPen=0
 function guard(e){
   if(e.pointerType==='mouse'||e.pointerType==='touch'){
     lastPen=0
     document.body.classList.remove('pen')
     return
   }
   const pen=e.pointerType==='pen'
   if(pen){
     document.body.classList.add('pen')
     lastPen=Date.now()
     if(e.target.closest('.ink')&&e.type.startsWith('pointer'))return
   }
   if(pen||(!e.pointerType&&e.detail!==0&&Date.now()-lastPen<700)){
     e.preventDefault()
     e.stopImmediatePropagation()
   }
 }
 for(const evt of ['pointerover','pointerdown','pointermove','pointerup','click','auxclick','dblclick','contextmenu'])
   document.addEventListener(evt,guard,{capture:true,passive:false})
}

export const colors=['#fa414f','#ffac18','#20b580','#3983fa','#ab50ed']
export function useInk(deck){
 const key='young:ink:'+deck.id+(deck.edition?':'+deck.edition:'')
 const palette=ref(false),armed=ref(false),erase=ref(false)
 const color=ref(colors[0]),width=ref(5),message=ref('')
 const strokes=shallowRef({}),dirty=ref(false)
 const history=new Map()
 let timer
 function tell(msg){
   message.value=msg
   clearTimeout(timer)
   timer=setTimeout(()=>message.value='',2400)
 }
 try{
   strokes.value=JSON.parse(localStorage.getItem(key))||{}
 }catch{tell('本地笔迹读取失败')}
 function update(file,value){
   const before=strokes.value[file]||[]
   if(before===value)return
   history.set(file,[...(history.get(file)||[]).slice(-29),before])
   strokes.value={...strokes.value,[file]:value}
   dirty.value=true
 }
 function undo(file){
   const prev=history.get(file)?.pop()
   if(!prev)return tell('本页没有可撤销的笔迹')
   strokes.value={...strokes.value,[file]:prev}
   dirty.value=true
 }
 function save(){
   try{
     localStorage.setItem(key,JSON.stringify(strokes.value))
     dirty.value=false
     tell('整份文稿的笔迹已保存到此浏览器')
   }catch{tell('本地存储失败，请导出当前页')}
 }
 function download(file){
   const paths=strokes.value[file]||[]
   if(!paths.length)return tell('本页还没有笔迹')
   const layer=document.createElementNS('http://www.w3.org/2000/svg','svg')
   layer.setAttribute('viewBox','0 0 1280 720')
   for(const s of paths){
     const path=document.createElementNS(layer.namespaceURI,'polyline')
     for(const [k,v] of Object.entries({points:s.points.join(' '),stroke:s.color,'stroke-width':s.width,'stroke-linecap':'round','stroke-linejoin':'round',fill:'none'}))path.setAttribute(k,v)
     layer.append(path)
   }
   const url=URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(layer)],{type:'image/svg+xml'}))
   const link=document.createElement('a')
   link.href=url
   link.download=deck.id+'-'+file.replace('.html','.svg')
   link.click()
   setTimeout(()=>URL.revokeObjectURL(url),1000)
 }
 onUnmounted(()=>clearTimeout(timer))
 return {palette,armed,color,erase,width,message,strokes,dirty,update,undo,save,download}
}
