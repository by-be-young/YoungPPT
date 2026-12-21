import {parseFragment} from 'parse5'
import {readFileSync,readdirSync,existsSync} from 'node:fs'
import assert from 'node:assert/strict'

const templates=new Map(readdirSync('templates').map(file=>[file.slice(0,-5),parseFragment(readFileSync('templates/'+file,'utf8'))]))
const photos=readFileSync('docs/sources/photos.md','utf8')
const children=n=>n.childNodes.filter(c=>c.nodeName!=='#text'||c.value.trim())
const attributes=n=>Object.fromEntries(n.attrs.map(a=>[a.name,a.value]))
const escape=s=>s.replace(/[.*+?^$\x7b\x7d()|[\]\\]/g,'\\$&')

export function validate(path,type,deck,source=readFileSync(path,'utf8')){
 const expected=templates.get(type)
 const fields={}
 const ok=(v,msg)=>assert(v,path+' ['+type+'] '+msg)
 ok(expected,'未知模板')
 ok(!source.includes('{{')&&!source.includes('}}'),'存在未填占位符')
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
 compare(expected,parseFragment(source,{onParseError:e=>assert.fail(path+' '+e.code)}))
 if(type==='cover')ok(fields.文稿标题===deck.title&&fields.分类===deck.category,'封面信息须与清单一致')
 if(fields.插图路径){
   const path=fields.插图路径
   ok(/^art\/[a-z0-9-]+\.(webp|png|jpg)$/.test(path)&&existsSync('public/'+path),'需使用本地照片')
   ok(photos.includes('| '+path+' |'),'请在 docs/sources/photos.md 登记照片来源')
 }
 if(type==='chart'){
   const nums=['上限','值一','值二','值三'].map(k=>fields[k])
   ok(nums.every(n=>/^\d+(\.\d+)?$/.test(n)&&Number.isFinite(+n)&&+n<=+nums[0])&&+nums[0]>0,'数值应在 0 与上限之间')
 }
 return fields
}
