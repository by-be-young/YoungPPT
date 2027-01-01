import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {parseFragment} from 'parse5'
import {drawableTag} from '../src/svg-flow.js'
import {ink} from '../src/markup.js'

function elements(node){
  return [node,...(node.childNodes||[]).flatMap(elements)]
}
const attr=(el,name)=>el.attrs?.find(a=>a.name===name)?.value
const record=(obj,keys)=>obj&&typeof obj==='object'&&!Array.isArray(obj)&&Object.keys(obj).every(k=>keys.includes(k))

export function inspectPage(path){
  const nodes=elements(parseFragment(ink(readFileSync(path,'utf8'))))
  const marks=[]
  for(const node of nodes.filter(n=>attr(n,'class')?.startsWith('ink-'))){
    let parent=node.parentNode
    while(parent&&!attr(parent,'data-step'))parent=parent.parentNode
    if(!parent||attr(parent,'class')==='page-art'||node.childNodes.length!==1)continue
    marks.push({word:node.childNodes[0].value,group:Number(attr(parent,'data-step'))})
  }
  const main=nodes.filter(n=>attr(n,'data-step')&&attr(n,'class')!=='page-art')
  const groups=[...new Set(main.map(n=>Number(attr(n,'data-step'))))].sort((a,b)=>a-b)
  const spotlight=main.filter(n=>attr(n,'data-anim')==='spotlight').map(n=>Number(attr(n,'data-step')))
  const fig=nodes.find(n=>n.tagName==='figure')
  const src=nodes.find(n=>n.tagName==='img'&&attr(n,'src')?.endsWith('.svg'))
  return {groups,marks,spotlight,src:attr(src||{},'src'),figureStep:Number(attr(fig||{},'data-step')),art:attr(fig||{},'class')==='page-art'}
}

export function svgNodes(src){
  assert(/^art\/[a-z0-9-]+\.svg$/.test(src),'需使用本地 SVG')
  const root=parseFragment(readFileSync('public/'+src,'utf8')).childNodes.find(n=>n.tagName==='svg')
  assert(root,src+' 缺少 svg')
  return root.childNodes.filter(n=>drawableTag(n.tagName))
}

export function checkPlan(page,info,previous){
  const {type,teaching:t}=page
  const ok=(v,msg)=>assert(v,page.file+' '+msg)
  if(t===undefined&&type!=='recall')return
  ok(record(t,['needs','revisit','beats','svg','cues']),'teaching 仅接受 needs、revisit、beats、svg、cues')
  for(const key of ['needs','revisit']){
    const refs=t[key]===undefined?[]:t[key]
    ok(Array.isArray(refs)&&new Set(refs).size===refs.length,key+' 应为不重复的文件名数组')
    for(const ref of refs)ok(previous.has(ref),key+' 必须指向已出现的正文页 '+ref)
  }
  if(type==='recall')ok(t.revisit?.length,'回忆核对须标明 revisit')
  const {groups,spotlight,src,figureStep,art}=info
  const beats=t.beats===undefined?groups.map(n=>({show:[n]})):t.beats
  ok(Array.isArray(beats)&&beats.length,'beats 应为非空数组')
  const at=new Map()
  beats.forEach((beat,i)=>{
    ok(record(beat,['show','ms'])&&Array.isArray(beat.show)&&beat.show.length,'每组需有 show')
    ok(beat.ms===undefined||(Number.isInteger(beat.ms)&&beat.ms>=1000&&beat.ms<=60000),'ms 须为 1000–60000 的整数')
    for(const n of beat.show){
      ok(groups.includes(n)&&!at.has(n),'重复或无效的 data-step '+n)
      at.set(n,i)
    }
  })
  ok(at.size===groups.length&&at.get(1)===0,'首组须含 1，所有步骤必须出现')
  for(const n of spotlight)ok(groups.filter(g=>g<n).every(g=>at.get(g)<at.get(n)),'聚光结论应在依据之后独立揭示')
  if(['example','practice','recall','divider'].includes(type)||/^(steps|flow)/.test(type)){
    ok(groups.every((g,i)=>!i||at.get(g)>at.get(groups[i-1])),'题目、推导、反馈或顺序步骤不可越序合并')
  }
  if(type.startsWith('inquiry'))ok(beats[0].show.length===1,'探究问题需要独立的思考时间')
  if(type.startsWith('figure'))ok(groups.filter(g=>g>figureStep).every(g=>at.get(g)>at.get(figureStep)),'先显示图容器，再解释')
  if(t.cues!==undefined){
    ok(!['cover','divider','end'].includes(type)&&Array.isArray(t.cues)&&t.cues.length,'cues 应为正文页非空数组')
    const used=new Set()
    for(const c of t.cues){
      ok(record(c,['kind','at','text','target','from'])&&['note','ring','underline','move'].includes(c.kind),'临时图形类型或字段无效')
      const pos=at.get(c.at)
      ok(pos!==undefined&&pos<beats.length-1&&!used.has(pos),'临时提示需要独占一个非末组')
      used.add(pos)
      if(c.kind==='note'||c.text!==undefined)
        ok(typeof c.text==='string'&&c.text.trim()===c.text&&/^[^<>\\$\r\n]{1,18}$/u.test(c.text)&&!/(==|__|\*\*|\[\[|\(\(|\{\{)/.test(c.text),'临时短注须为 1–18 字纯文本')
      ok((c.kind==='move')===('from' in c)&&(c.kind!=='note')===('target' in c),'检查临时图形的起点和终点')
      if(c.kind==='move')ok(c.from!==c.target,'移动起点与终点不能相同')
      for(const key of ['from','target']){
        if(!(key in c))continue
        const word=c[key],hits=info.marks.filter(m=>m.word===word)
        ok(typeof word==='string'&&word.trim()&&!word.includes('\\')&&hits.length===1&&at.get(hits[0].group)<=pos,'提示须指向已出现且唯一的正文标记 '+word)
      }
    }
  }
  if(t.svg===undefined)return
  const spec=t.svg
  ok(src&&record(spec,['static','steps','after']),'svg 需要图示，且只接受 static、steps、after')
  ok(Array.isArray(spec.steps)&&spec.steps.length&&spec.steps.every(a=>Array.isArray(a)&&a.length),'SVG 分组不能为空')
  ok(spec.static===undefined||Array.isArray(spec.static),'static 应为数组')
  const all=[...(spec.static||[]),...spec.steps.flat()]
  const count=svgNodes(src).length
  ok(all.length===count&&new Set(all).size===count&&all.every(n=>Number.isInteger(n)&&n>=0&&n<count),'SVG 索引应完整且不重复')
  if(spec.after!==undefined){
    const after=spec.after
    ok(!art&&Array.isArray(after)&&after.length===spec.steps.length,'after 只适用于普通图解，数量须与 SVG 步数一致')
    ok(after.every((g,i)=>at.has(g)&&at.get(g)>=at.get(i?after[i-1]:figureStep)),'SVG 必须随图容器或其后的文字，按播放顺序展开')
  }
}

export function checkTeaching(dir,pages){
  const previous=new Set()
  for(const p of pages){
    assert(/^[a-z0-9-]+\.html$/.test(p.file),'文件名无效')
    if(p.teaching!==undefined||p.type==='recall')checkPlan(p,inspectPage(dir+p.file),previous)
    if(!['cover','divider','end'].includes(p.type))previous.add(p.file)
  }
}
