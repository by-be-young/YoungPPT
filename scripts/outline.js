import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {checkTeaching,inspectPage,svgNodes} from './teaching.js'
const [id,file]=process.argv.slice(2)
assert(/^[a-z0-9][a-z0-9-]*$/.test(id||''),'请指定文稿 ID')
const dir='content/'+id+'/'
const {pages,title}=JSON.parse(readFileSync(dir+'deck.json','utf8'))
assert(!file||pages.some(p=>p.file===file),'没有这个页面')
console.log(title,'·',pages.length,'页')
let chapter=[]
function review(){
  if(id==='template-guide'||!chapter.length)return
  const last=chapter.at(-1)
  if(last.title!==chapter[0].title+'——考点梳理')console.log('  提示：核对章末梳理的位置。')
  if(!chapter.some(p=>p.teaching?.revisit?.length||['practice','recall'].includes(p.type)))
    console.log('  提示：确认读者有独立判断的机会，可用现有页口头提问。')
}
for(const [i,p] of pages.entries()){
  if(!file&&p.type==='divider'){review();chapter=[p]}
  else if(chapter.length&&p.type!=='end')chapter.push(p)
  if(file&&file!==p.file)continue
  const t=p.teaching||{}
  console.log(i+1,p.file,p.type,p.title)
  if(t.needs?.length)console.log('  先修',t.needs.join('、'))
  for(const ref of t.revisit||[]){
    const k=pages.findIndex(x=>x.file===ref)
    console.log('  回访',ref,k>=0&&k<i?'中间隔了 '+(i-k-1)+' 页':'检查引用')
  }
  if(t.beats)console.log('  原始组',t.beats.map(b=>b.show.join('+')+(b.ms?' ('+b.ms+'ms)':'')).join(' → '))
  for(const c of t.cues||[])console.log('  临时提示',c.at,c.kind,c.from||'',c.target||'',c.text||'')
  if(file){
    const {groups,src}=inspectPage(dir+file)
    console.log('  母版步骤',groups.join(' → '))
    if(src)svgNodes(src).forEach((n,i)=>console.log(i,n.tagName,n.childNodes.find(c=>c.value?.trim())?.value||n.attrs.slice(0,3).map(a=>a.name+'='+a.value.slice(0,26)).join(' ')))
  }
}
if(!file)review()
checkTeaching(dir,pages)
