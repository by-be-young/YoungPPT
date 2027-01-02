// 阅读器“文字大纲”视图的数据：章（含开篇与结课）→ 按知识点合并的条目。
// 同一章内连续多页若共用主题前缀（——、：、·）或标题关键词相近，则合并为一条目录，
// 跳转时落在该组第一页；开篇、结课、章首导图与章末梳理各自单独成条，不再展开页内要点。

const SEP=/^(.+?)\s*(?:——|：|·)\s*/
const PARTICLES='的与和及或在中下为是等'
const EDGE=new RegExp('^['+PARTICLES+']+|['+PARTICLES+']+$','g')
const STOP=new Set([
 '一个','一种','两种','三种','四种','五种','六种','各类','基本','常用','不同','主要','一般','相关','以及','通过','进行','使用','这一','这种','可以','需要','如何',
 '方式','方法','过程','原理','规则','对比','计算','例题','练习','考点','梳理','本章','思维','导图','含义','步骤','作用','特点','概念','问题','类型'
])
const GENERIC=new Set(['协议','数据','网络','地址'])

/** 提取用于判断标题相近的词元：英文/编号词 + 中文实词二元组（去掉虚词与通用词）。 */
function tokens(text){
 const out=new Set()
 for(const m of text.toLowerCase().matchAll(/[a-z0-9]+(?:\/[a-z0-9]+)?/g)){
  const s=m[0]
  if(/[a-z]/.test(s)&&s.length>=2)out.add(s)
 }
 for(const run of text.split(/[^\u4e00-\u9fa5]+/).filter(Boolean)){
  for(let i=0;i<run.length-1;i++){
   const bg=run.slice(i,i+2)
   if(STOP.has(bg)||PARTICLES.includes(bg[0])||PARTICLES.includes(bg[1]))continue
   out.add(bg)
  }
 }
 return out
}

function intersect(a,b){
 const out=new Set()
 for(const x of a)if(b.has(x))out.add(x)
 return out
}

/** 去掉与章名重复的标题前缀。 */
function display(title,chapter){
 let d=title
 if(chapter){
  for(const sep of ['——','：','·']){
   if(d.startsWith(chapter+sep)&&d.length>chapter.length+sep.length){
    d=d.slice(chapter.length+sep.length).trim()
    break
   }
  }
 }
 return d
}

/** 几条标题的最长公共子串，用来给合并条目起名。 */
function commonText(titles){
 const a=titles[0]||''
 let best=''
 for(let i=0;i<a.length;i++){
  for(let j=i+best.length+1;j<=a.length;j++){
   const s=a.slice(i,j)
   if(s.length>best.length&&titles.every(t=>t.includes(s)))best=s
  }
 }
 return best.replace(EDGE,'').trim()
}

function itemOf(g,pages){
 const first=pages[g.items[0].n-1]
 const single=g.items.length===1
 let label=g.items[0].title
 if(!single){
  if(g.explicit)label=g.explicit
  else{
   const common=commonText(g.items.map(i=>i.title))
   label=common.length>=2&&!GENERIC.has(common)?common:g.items[0].title
  }
 }
 const title=single?`${g.items[0].n}　${g.items[0].full}`:g.items.map(i=>i.n+'　'+i.full).join('\n')
 return {
  n:g.items[0].n,end:g.items.at(-1).n,count:g.items.length,
  file:first.file,title,label,type:first.type,tone:first.tone,
  pages:g.items.map(i=>i.n)
 }
}

/** 构建两级的文字大纲：开篇 / 各章（章封面可直达）/ 结课，章内按知识点合并连续页。 */
export function buildOutline(deck){
 const pages=deck.pages||[]
 const divs=[]
 pages.forEach((p,i)=>{if(p.type==='divider')divs.push(i)})

 function makeItems(from,to,chapter,grouped){
  const groups=[]
  let cur=null
  for(let i=from;i<to;i++){
   const p=pages[i],n=i+1,d=display(p.title,chapter)
   const special=d==='本章思维导图'||d==='考点梳理'||p.type==='end'
   const explicit=grouped&&!special?d.match(SEP)?.[1].trim()||null:null
   const tok=tokens(d)
   let merge=false
   if(cur&&grouped&&!special&&!cur.special){
    if(explicit){
     if(cur.explicit===explicit)merge=true
     else if(cur.explicit===null){
      // 无分隔符的页若已完整包含新出现的主题前缀（如“CSMA/CD 工作过程”与“CSMA/CD——…”），并入主题组
      const prev=cur.items.at(-1).title.toLowerCase()
      if(prev.includes(explicit.toLowerCase())){merge=true;cur.explicit=explicit}
     }
    }else if(cur.explicit===null&&cur.common.size&&intersect(tok,cur.common).size){
     merge=true
    }
   }
   if(merge){
    cur.items.push({n,title:d,full:p.title})
    if(cur.explicit===null)cur.common=intersect(tok,cur.common)
   }else{
    cur={explicit,common:tok,items:[{n,title:d,full:p.title}],special}
    groups.push(cur)
   }
  }
  return groups.map(g=>itemOf(g,pages))
 }

 const parts=[]
 if(!divs.length){
  const bodyEnd=pages.at(-1)?.type==='end'?pages.length-1:pages.length
  if(bodyEnd>0)parts.push({kind:'intro',key:'intro',label:'开篇',page:1,items:makeItems(0,bodyEnd,null,false)})
  if(pages.length>bodyEnd)parts.push({kind:'end',key:'end',label:'结课',page:bodyEnd+1,items:makeItems(bodyEnd,pages.length,null,false)})
  return parts
 }
 if(divs[0]>0){
  parts.push({kind:'intro',key:'intro',label:'开篇',page:1,items:makeItems(0,divs[0],null,false)})
 }
 let endStart=pages.length
 divs.forEach((di,k)=>{
  const next=divs[k+1]
  let end=next??pages.length
  if(next===undefined&&pages.at(-1)?.type==='end')end=pages.length-1
  const div=pages[di]
  parts.push({kind:'chapter',key:'part-'+div.file,no:String(k+1).padStart(2,'0'),label:div.title,page:di+1,items:makeItems(di+1,end,div.title,true)})
  if(next===undefined)endStart=end
 })
 if(endStart<pages.length){
  parts.push({kind:'end',key:'end',label:'结课',page:endStart+1,items:makeItems(endStart,pages.length,null,false)})
 }
 return parts
}
