import {parseFragment} from 'parse5'
import {readFileSync,readdirSync,existsSync} from 'node:fs'
import assert from 'node:assert/strict'
import katex from 'katex'

const templates=new Map(readdirSync('templates').filter(f=>f.endsWith('.html')).map(file=>[file.slice(0,-5),readFileSync('templates/'+file,'utf8')]))
const LEAD=/[ \t]*<p class="precede"[\s\S]*?<\/p>[ \t]*\n?/
const photos=readFileSync('docs/sources/photos.md','utf8')
const diagrams=existsSync('docs/sources/diagrams.md')?readFileSync('docs/sources/diagrams.md','utf8'):''
const children=n=>n.childNodes.filter(c=>c.nodeName!=='#text'||c.value.trim())
const attributes=n=>Object.fromEntries(n.attrs.map(a=>[a.name,a.value]))
const escape=s=>s.replace(/[.*+?^$\x7b\x7d()|[\]\\]/g,'\\$&')

export function assertMath(text,where){
  const inline=text.match(/\\\([\s\S]+?\\\)/g)||[]
  const display=text.match(/\\\[[\s\S]+?\\\]/g)||[]
  const rest=text.replace(/\\\([\s\S]+?\\\)/g,'').replace(/\\\[[\s\S]+?\\\]/g,'')
  assert(!/\\[()[\]]/.test(rest),where+' 公式定界符不成对，请使用 \\(...\\) 或 \\[...\\]')
  assert(!/\$[^$\n]+\$/.test(rest),where+' 请使用 \\(...\\) 与 \\[...\\] 书写公式，不要使用 $')
  for(const [list,mode] of [[inline,false],[display,true]]){
    for(const raw of list){
      const tex=raw.slice(2,-2)
      try{
        katex.renderToString(tex,{throwOnError:true,displayMode:mode,strict:'ignore'})
      }catch(error){
        assert.fail(where+' 公式无法按 KaTeX 解析：'+raw+' → '+error.message.split('\n')[0])
      }
    }
  }
}

function checkMathTree(node,where){
  if(node.nodeName==='#text')assertMath(node.value,where)
  for(const child of node.childNodes||[])checkMathTree(child,where)
}

const ART_TYPES=/^(term|terms|map|flow|steps|formula|table|chart|example|practice)/

function extractPageArt(doc,path,type){
 const ok=(v,msg)=>assert(v,path+' [page-art] '+msg)
 const section=children(doc).find(n=>n.nodeName==='section')
 ok(section,'缺少 section 容器')
 const list=children(section)
 const blocks=list.filter(n=>n.nodeName==='figure'&&attributes(n).class==='page-art')
 if(!blocks.length)return
 ok(ART_TYPES.test(type),'该母版已有图像结构，不使用 .page-art')
 ok(blocks.length===1,'每页最多一个 .page-art 图解条')
 const fig=blocks[0]
 ok(list.at(-1)===fig,'.page-art 必须是 section 最后一个直接子节点')
 const attrs=attributes(fig)
 ok(Object.keys(attrs).length===3&&attrs.class==='page-art'&&attrs['data-step']==='1'&&attrs['data-anim']==='zoom','.page-art 属性必须固定为 class="page-art" data-step="1" data-anim="zoom"')
 const kids=children(fig)
 ok(kids.length===2&&kids[0].nodeName==='img'&&kids[1].nodeName==='figcaption','.page-art 只能包含 img 与 figcaption 两个子元素')
 const img=kids[0],cap=kids[1]
 const ia=attributes(img)
 ok(Object.keys(ia).length===2&&typeof ia.src==='string'&&typeof ia.alt==='string','img 只能包含 src 与 alt 属性')
 ok(ia.alt.trim()===ia.alt&&ia.alt.length>0,'img 缺少 alt 说明')
 const src=ia.src
 if(/\.svg$/.test(src)){
   ok(/^art\/[a-z0-9-]+\.svg$/.test(src)&&existsSync('public/'+src),'SVG 图解需使用 public/art 下的本地文件')
   ok(diagrams.includes('| '+src+' |'),'请在 docs/sources/diagrams.md 登记图解来源')
 }else{
   ok(/^art\/[a-z0-9-]+\.(webp|png|jpg)$/.test(src)&&existsSync('public/'+src),'照片需使用 public/art 下的本地文件')
   ok(photos.includes('| '+src+' |'),'请在 docs/sources/photos.md 登记照片来源')
 }
 ok(keysEmpty(cap)&&cap.childNodes.every(n=>n.nodeName==='#text'),'figcaption 不能带属性或子标签')
 const text=(cap.childNodes||[]).map(n=>n.value||'').join('')
 ok(text.trim()===text&&text.length>0,'figcaption 不能为空或带首尾空格')
 checkMathTree(cap,path)
 section.childNodes.splice(section.childNodes.indexOf(fig),1)
}
const keysEmpty=n=>Object.keys(attributes(n)).length===0

export function validate(path,type,deck,source=readFileSync(path,'utf8')){
 const template=templates.get(type)
 const ok=(v,msg)=>assert(v,path+' ['+type+'] '+msg)
 const fields={}
 ok(template,'未知模板')
 const expected=parseFragment(source.includes('class="precede"')?template:template.replace(LEAD,''))
 ok(!/\{\{[^{}]+\}\}/.test(source)&&!source.includes('{{'),'存在未填占位符')
 function match(pattern,value){
   const slots=pattern.match(/{{.+?}}/g)||[]
   const regex=pattern.split(/{{.+?}}/g).map(escape).join('(.+?)')
   const values=value.match(new RegExp('^'+regex+'$','u'))
   ok(values,'未遵守模板格式 '+pattern)
   slots.forEach((slot,i)=>{
     const key=slot.slice(2,-2),v=values[i+1]
     ok(v.trim()===v&&v.length&&(!(key in fields)||fields[key]===v),'字段为空或重复值不一致 '+key)
     fields[key]=v
   })
 }
 function compare(a,b){
   ok(a.nodeName===b.nodeName,'应为 '+a.nodeName+'，实际为 '+b.nodeName)
   if(a.nodeName==='#text') return match(a.value.trim(),b.value.trim())
   if(a.attrs){
     const x=attributes(a),y=attributes(b)
     ok(Object.keys(x).length===b.attrs.length&&Object.keys(x).every(k=>Object.hasOwn(y,k)),'禁止修改 '+a.nodeName+' 的属性结构')
     for(const k in x)match(x[k],y[k])
   }
   const left=children(a),right=children(b)
   ok(left.length===right.length,a.nodeName+' 子节点数应为 '+left.length)
   left.forEach((n,i)=>compare(n,right[i]))
 }
 const doc=parseFragment(source,{onParseError:e=>assert.fail(path+' '+e.code)})
 extractPageArt(doc,path,type)
 compare(expected,doc)
 checkMathTree(doc,path)
 if(type==='cover')ok(fields.文稿标题===deck.title&&fields.分类===deck.category,'封面信息须与清单一致')
 if(fields.插图路径){
   const path=fields.插图路径
   ok(/^art\/[a-z0-9-]+\.(webp|png|jpg)$/.test(path)&&existsSync('public/'+path),'需使用本地照片')
   ok(photos.includes('| '+path+' |'),'请在 docs/sources/photos.md 登记照片来源')
 }
 if(fields.图示路径){
   const path=fields.图示路径
   ok(/^art\/[a-z0-9-]+\.svg$/.test(path)&&existsSync('public/'+path),'需使用本地 SVG 图示')
   ok(diagrams.includes('| '+path+' |'),'请在 docs/sources/diagrams.md 登记图示来源')
 }
 if(type.startsWith('chart')){
   const values=Object.keys(fields).filter(k=>k.startsWith('值')).map(k=>fields[k])
   const nums=[fields['上限'],...values]
   ok(values.length>=2&&nums.every(n=>/^\d+(\.\d+)?$/.test(n)&&Number.isFinite(+n)&&+n<=+nums[0])&&+nums[0]>0,'数值应在 0 与上限之间')
 }
 return fields
}
