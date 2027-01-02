// 阅读器“文字大纲”视图的数据：章（含开篇与结课）→ 页 → 页内要点。
const SUPER={0:'⁰',1:'¹',2:'²',3:'³',4:'⁴',5:'⁵',6:'⁶',7:'⁷',8:'⁸',9:'⁹',n:'ⁿ',i:'ⁱ'}

/** 把页内要点里的行内公式降成可读纯文本，用于窄栏大纲。 */
function texText(text){
 return text.replace(/\\\((.+?)\\\)/g,(_,tex)=>{
  const body=tex
   .replace(/\\times/g,'×').replace(/\\div/g,'÷').replace(/\\cdot/g,'·')
   .replace(/\\le/g,'≤').replace(/\\ge/g,'≥').replace(/\\approx/g,'≈')
   .replace(/\\log_2/g,'log₂').replace(/\\min/g,'min').replace(/\\max/g,'max')
   .replace(/\\text\{([^{}]*)\}/g,'$1').replace(/\\mathrm\{([^{}]*)\}/g,'$1')
   .replace(/\^\{([^{}]+)\}/g,(_,exp)=>[...exp].every(ch=>SUPER[ch])?[...exp].map(ch=>SUPER[ch]).join(''):'^('+exp+')')
   .replace(/\^([0-9a-zA-Z])/g,(_,ch)=>SUPER[ch]||'^'+ch)
   .replace(/_\{([^{}]+)\}/g,'$1').replace(/_([a-zA-Z0-9])/g,'$1')
   .replace(/\\[a-zA-Z]+/g,'').replace(/[{}]/g,'')
  return body
 })
}

const plain=text=>texText(text.replace(/\s+/g,' ').trim()).replace(/\s+/g,' ').trim()

const unique=list=>[...new Set(list.map(plain).filter(Boolean))]

/** 从母版结构提取可列进大纲的页内要点（术语卡、分支、步骤、要点、对象、环节）。 */
export function outlinePoints(type,root){
 const take=selector=>unique([...root.querySelectorAll(selector)].map(el=>el.textContent))
 if(type.startsWith('terms')) return take('.cards article h2')
 if(type.startsWith('map')) return unique([...root.querySelectorAll('.tree p')].map(el=>el.textContent.split(/\s*·\s*/)[0]))
 if(type.startsWith('steps')||type==='flow') return take('.flow b')
 if(type.startsWith('figure')) return take('.points li')
 if(type.startsWith('chart')) return take('.bars > div > span')
 if(type.startsWith('table')) return unique([...root.querySelectorAll('thead th[scope="col"]')].slice(1).map(el=>el.textContent))
 if(type.startsWith('inquiry')) return take('.reasoning ol li b')
 return []
}

function leaf(page,n,chapter){
 let display=page.title
 if(chapter){
  for(const sep of ['——','：']){
   if(display.startsWith(chapter+sep)&&display.length>chapter.length+sep.length){
    display=display.slice(chapter.length+sep.length).trim()
    break
   }
  }
 }
 return {n,file:page.file,title:page.title,display,type:page.type,tone:page.tone,points:page.points||[]}
}

/** 由 deck 构建多级大纲：开篇 / 各章（章封面可直达）/ 结课。 */
export function buildOutline(deck){
 const pages=deck.pages||[]
 const divs=[]
 pages.forEach((p,i)=>{if(p.type==='divider')divs.push(i)})
 const parts=[]
 if(!divs.length){
  const bodyEnd=pages.at(-1)?.type==='end'?pages.length-1:pages.length
  if(bodyEnd>0)parts.push({kind:'intro',key:'intro',label:'开篇',page:1,pages:pages.slice(0,bodyEnd).map((p,i)=>leaf(p,i+1))})
  if(pages.length>bodyEnd)parts.push({kind:'end',key:'end',label:'结课',page:bodyEnd+1,pages:pages.slice(bodyEnd).map((p,i)=>leaf(p,bodyEnd+i+1))})
  return parts
 }
 if(divs[0]>0){
  parts.push({kind:'intro',key:'intro',label:'开篇',page:1,pages:pages.slice(0,divs[0]).map((p,i)=>leaf(p,i+1))})
 }
 let endStart=pages.length
 divs.forEach((di,k)=>{
  const next=divs[k+1]
  let end=next??pages.length
  if(next===undefined&&pages.at(-1)?.type==='end')end=pages.length-1
  const div=pages[di]
  const children=[]
  for(let i=di+1;i<end;i++)children.push(leaf(pages[i],i+1,div.title))
  parts.push({kind:'chapter',key:'part-'+div.file,no:String(k+1).padStart(2,'0'),label:div.title,page:di+1,pages:children})
  if(next===undefined)endStart=end
 })
 if(endStart<pages.length){
  parts.push({kind:'end',key:'end',label:'结课',page:endStart+1,pages:pages.slice(endStart).map((p,i)=>leaf(p,endStart+i+1))})
 }
 return parts
}
