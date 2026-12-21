import {readdirSync,readFileSync,existsSync} from 'node:fs'
import {parseFragment} from 'parse5'
import assert from 'node:assert/strict'

const read = path => readFileSync(path,'utf8')
const asset = path => typeof path==='string' && /^[\w./-]+$/.test(path) && !path.startsWith('/') && !path.includes('..') && existsSync('public/'+path)
const filled = v => typeof v==='string' && v.trim().length>0
let pages=0
for(const id of readdirSync('content')){
  assert.match(id,/^[a-z0-9-]+$/)
  const dir='content/'+id+'/'
  const d=JSON.parse(read(dir+'deck.json'))
  assert([d.title,d.category,d.description].every(filled),id+' 缺少基本信息')
  assert(Array.isArray(d.tags)&&d.tags.every(filled),id+' 标签无效')
  assert.match(d.accent,/^#[a-f\d]{6}$/i)
  assert(new Date(d.date).toISOString().slice(0,10)===d.date,id+' 日期无效')
  if(d.featured!=null) assert(Number.isInteger(d.featured)&&d.featured>0&&asset(d.image),id+' 精选信息无效')
  assert(Array.isArray(d.pages)&&d.pages.length&&new Set(d.pages.map(p=>p.file)).size===d.pages.length,id+' 页数或文件名无效')
  for(const {file,title} of d.pages){
    const path=dir+file
    assert(filled(title)&&/^[\w-]+\.html$/.test(file),path)
    const root=parseFragment(read(path),{onParseError:e=>assert.fail(path+' '+e.code)})
    assert(root.childNodes.filter(n=>n.tagName).length===1,path+' 需要唯一根元素')
    function visit(n){
      assert(!/^(script|iframe|embed|object|style|link|meta|base|form|input|button|a|video|audio|animate|foreignObject)$/i.test(n.tagName),path)
      for(const {name,value} of n.attrs||[]){
        assert(!/^on|href|srcset|tabindex|contenteditable/i.test(name)&&!/javascript:|url\s*\(/i.test(value),path+' 禁止 '+name)
        if(name==='src') assert(asset(value),path+' 图片不存在 '+value)
      }
      if(n.tagName==='img') assert(n.attrs.some(a=>a.name==='alt'),path+' 需要 alt')
      n.childNodes?.forEach(visit)
    }
    visit(root)
    pages++
  }
}
assert(pages>0)
console.log('校验通过，共 '+pages+' 页 HTML')
