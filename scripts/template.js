import {parseFragment} from 'parse5'
import {readFileSync,readdirSync,existsSync} from 'node:fs'
import assert from 'node:assert/strict'
import katex from 'katex'

const templates=new Map(readdirSync('templates').map(file=>[file.slice(0,-5),parseFragment(readFileSync('templates/'+file,'utf8'))]))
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

export function validate(path,type,deck,source=readFileSync(path,'utf8')){
 const expected=templates.get(type)
 const fields={}
 const ok=(v,msg)=>assert(v,path+' ['+type+'] '+msg)
 ok(expected,'未知模板')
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