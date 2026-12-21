import {ref,watch,computed} from 'vue'
const manifests=import.meta.glob('../content/*/deck.json',{eager:true,import:'default'})
const files=import.meta.glob('../content/*/*.html',{eager:true,query:'?raw',import:'default'})
export const decks=Object.entries(manifests).map(([path,d])=>{
  const id=path.split('/')[2]
  const pages=d.pages.map(p=>{
    const html=files['../content/'+id+'/'+p.file]
    const template=document.createElement('template')
    template.innerHTML=html
    const steps=Math.max(1,...Array.from(template.content.querySelectorAll('[data-step]'),el=>Number(el.dataset.step)))
    return {...p,html,steps}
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
const autoplay=saved('autoplay',false)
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
