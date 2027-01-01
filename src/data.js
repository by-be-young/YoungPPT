import {ref,watch,computed} from 'vue'
const manifests=import.meta.glob('../content/*/deck.json',{eager:true,import:'default'})
const files=import.meta.glob('../content/*/*.html',{eager:true,query:'?raw',import:'default'})
const ink=html=>html.replace(/>([^<]+)</g,(match,text)=>'>'+text
  .replace(/==((?:(?!==).)+?)==/g,'<span class="ink-hl">$1</span>')
  .replace(/__((?:(?!__).)+?)__/g,'<span class="ink-ul">$1</span>')
  .replace(/\(\(((?:(?!\)\)).)+?)\)\)/g,'<span class="ink-ring">$1</span>')
  .replace(/\[\[((?:(?!\]\]).)+?)\]\]/g,'<span class="ink-box">$1</span>')
  .replace(/\*\*((?:(?!\*\*).)+?)\*\*/g,'<span class="ink-dot">$1</span>')
  +'<')
export const decks=Object.entries(manifests).map(([path,d])=>{
  const id=path.split('/')[2]
  const pages=d.pages.map(p=>{
    const html=ink(files['../content/'+id+'/'+p.file])
    const template=document.createElement('template')
    template.innerHTML=html
    const steps=Math.max(1,...Array.from(template.content.querySelectorAll('[data-step]'),el=>Number(el.dataset.step)))
    const hasSvg=!!template.content.querySelector('figure img[src$=".svg"]')
    const hasArt=!!template.content.querySelector('.page-art')
    const figureStep=Number(template.content.querySelector('figure[data-step]')?.dataset.step)
    return {...p,html,steps,hasSvg,hasArt,figureStep}
  })
  const search=[d.title,d.category,...d.tags,d.description,...pages.map(p=>p.title+' '+p.html.replace(/<[^>]+>/g,' '))].join(' ').toLowerCase()
  return {...d,id,pages,search}
}).sort((a,b)=>b.date.localeCompare(a.date))

export function saved(key,initial){
  const val=ref(initial)
  try{val.value=JSON.parse(localStorage.getItem('young:'+key))??initial}catch{}
  watch(val,v=>{try{localStorage.setItem('young:'+key,JSON.stringify(v))}catch{}},{deep:true})
  return val
}
export const favorites=saved('favorites',[])
export const recent=saved('recent',{})
for(const deck of decks){
  if(recent.value[deck.id]?.edition!==deck.edition)delete recent.value[deck.id]
}
export const animate=saved('animate',!matchMedia('(prefers-reduced-motion: reduce)').matches)
const autoplay=saved('autoplay',true)
export const animationOptions=[
  {value:'click',label:'点击分步'},{value:'auto',label:'自动播放'},{value:'off',label:'关闭动画'}
]
export const speedOptions=[
  {value:0.5,label:'很慢'},{value:0.75,label:'慢'},{value:1,label:'中'},
  {value:1.5,label:'快'},{value:2,label:'很快'}
].map(o=>({...o,detail:o.value+'×'}))
export const playbackRate=saved('playbackRate',1)
if(!speedOptions.some(o=>o.value===playbackRate.value))playbackRate.value=1
export const animationMode=computed({
  get:()=>animate.value?(autoplay.value?'auto':'click'):'off',
  set:value=>{
    animate.value=value!=='off'
    autoplay.value=value==='auto'
  }
})
export const layout=saved('layout','grid')
export const mode=saved('mode','single')
export const pinned=saved('pinned',false)
