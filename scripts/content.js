import {readFileSync,readdirSync,mkdirSync,writeFileSync,existsSync} from 'node:fs'
import assert from 'node:assert/strict'
import {TONES} from '../src/palette.js'

const [action,id,arg,name,title,tone='sage']=process.argv.slice(2)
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
    const file=type+'.html'
    copy(type,file,{文稿标题:arg,分类:name})
    deck.pages.push({type,file,title:type==='cover'?arg:label,tone})
  }
}else{
  assert(action==='page'&&title&&/^[a-z0-9-]+$/.test(name||'')&&!['cover','end'].includes(arg),'需要模板、文件短名、目录标题和可选色名')
  assert(Object.hasOwn(TONES,tone),'未知配色 '+tone)
  deck=JSON.parse(readFileSync(path,'utf8'))
  const file=name+'.html'
  copy(arg,file)
  deck.pages.splice(-1,0,{type:arg,file,title,tone})
  deck.date=new Date().toLocaleDateString('sv-SE')
}
writeFileSync(path,JSON.stringify(deck,null,2)+'\n')
console.log(dir+' 已创建内容。请填写所有 {{字段}}，修改标题与配色，补齐标签，运行 npm run check。')