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
// null 沿用文稿节奏，固定间隔以秒为单位在本机保存。
export const stepSeconds=saved('stepSeconds',null)
if(!Number.isFinite(stepSeconds.value)||stepSeconds.value<0.5||stepSeconds.value>60)stepSeconds.value=null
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
