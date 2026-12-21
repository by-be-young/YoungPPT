import {ref,watch} from 'vue'
const manifests=import.meta.glob('../content/*/deck.json',{eager:true,import:'default'})
const files=import.meta.glob('../content/*/*.html',{eager:true,query:'?raw',import:'default'})
export const decks=Object.entries(manifests).map(([path,d])=>{
  const id=path.split('/')[2]
  const pages=d.pages.map(p=>({...p,html:files['../content/'+id+'/'+p.file]}))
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
export const animate=saved('animate',!matchMedia('(prefers-reduced-motion: reduce)').matches)
export const layout=saved('layout','grid')
export const mode=saved('mode','single')
export const pinned=saved('pinned',false)
