import {readFileSync,readdirSync,mkdirSync,writeFileSync,existsSync} from 'node:fs'
import assert from 'node:assert/strict'
import {TONES} from '../src/palette.js'

const args=process.argv.slice(2)
const bare=args.at(-1)==='--bare'
if(bare)args.pop()
function option(flag){
  const index=args.indexOf(flag)
  if(index<0)return
  const value=args.splice(index,2)[1]
  assert(args[0]==='page'&&value&&!value.startsWith('--'),flag+' 后需指定已有文件名')
  return value
}
const before=option('--before')
const teaching={}
const cueFile=option('--cues')
for(const key of ['needs','revisit']){
  const value=option('--'+key)
  if(value)teaching[key]=value.split(',')
}
const [action,id,arg,name,title,tone='sage']=args
assert(!bare||action==='new','--bare 仅用于新建文稿')
assert(args.length<=(action==='page'?6:4),'多余的命令参数')
assert.match(id||'',/^[a-z0-9][a-z0-9-]*$/,'需要英文目录名')
const dir='content/'+id+'/'
const path=dir+'deck.json'
const copy=(type,file,replacements={})=>{
  assert(readdirSync('templates').includes(type+'.html'),'未知模板 '+type)
  let body=readFileSync('templates/'+type+'.html','utf8')
  for(const [k,v] of Object.entries(replacements)) body=body.replaceAll('{{'+k+'}}',()=>v)
  writeFileSync(dir+file,body,{flag:'wx'})
}
let deck
if(action==='new'){
  assert(arg&&name&&!/[<>&]/.test(arg+name),'请提供纯文本标题和分类')
  assert(!existsSync(dir),'文稿已存在')
  mkdirSync(dir)
  deck={title:arg,category:name,tags:[],date:new Date().toLocaleDateString('sv-SE'),description:'{{文稿简介}}',accent:'#416c5c',pages:[]}
  for(const [type,label] of [['cover','封面'],['concept','情境导入'],['end','课后练习']]){
    if(bare&&type==='concept')continue
    const file=type+'.html'
    copy(type,file,{文稿标题:arg,分类:name})
    deck.pages.push({type,file,title:type==='cover'?arg:label,tone})
  }
}else{
  assert(action==='page'&&title&&/^[a-z0-9-]+$/.test(name||'')&&!['cover','end'].includes(arg),'需要模板、文件短名、目录标题和可选色名')
  assert(Object.hasOwn(TONES,tone),'未知配色 '+tone)
  deck=JSON.parse(readFileSync(path,'utf8'))
  const file=name+'.html'
  const index=before?deck.pages.findIndex(p=>p.file===before):deck.pages.length-1
  assert(index>0,'插页目标不存在或位于封面之前')
  const earlier=new Set(deck.pages.slice(0,index).filter(p=>!['cover','divider'].includes(p.type)).map(p=>p.file))
  for(const refs of Object.values(teaching)){
    assert(new Set(refs).size===refs.length&&refs.every(f=>earlier.has(f)),'先修与回访须引用插入位置之前的正文页，不可重复')
  }
  assert(!/[<>&]/.test(title),'请使用纯文本标题')
  if(cueFile){
    teaching.cues=JSON.parse(readFileSync(cueFile,'utf8'))
    assert(Array.isArray(teaching.cues)&&teaching.cues.length,'--cues 需要非空 JSON 数组')
  }
  copy(arg,file,{标题:title,章节标题:title,考点:title,术语:title})
  const page={type:arg,file,title,tone}
  if(Object.keys(teaching).length)page.teaching=teaching
  deck.pages.splice(index,0,page)
  deck.date=new Date().toLocaleDateString('sv-SE')
}
writeFileSync(path,JSON.stringify(deck,null,2)+'\n')
console.log(dir+' 已创建内容。请填写所有 {{字段}}，修改标题与配色，补齐标签，运行 npm run check。')
