import {readdirSync,readFileSync,existsSync} from 'node:fs'
import assert from 'node:assert/strict'
import {validate} from './template.js'
import {TONES,SITE_ACCENT} from '../src/palette.js'

const filled=v=>typeof v==='string'&&v.trim()&&!v.includes('{{')
const HEADING={cover:'文稿标题',concept:'标题',term:'术语',divider:'章节标题',example:'考点',practice:'考点',end:'任务'}
const headingFor=type=>{
 if(HEADING[type])return HEADING[type]
 return ['terms','map','flow','steps','formula','table','figure','chart'].some(k=>type.startsWith(k))?'标题':''
}
let pages=0
const ids=readdirSync('content')
for(const id of ids){
 const dir='content/'+id+'/'
 const d=JSON.parse(readFileSync(dir+'deck.json','utf8'))
 assert.match(id,/^[a-z0-9][a-z0-9-]*$/)
 assert([d.title,d.category,d.description].every(filled),id+' 缺少基本信息')
 assert(Array.isArray(d.tags)&&d.tags.length&&d.tags.every(filled),id+' 标签无效')
 assert(d.accent===SITE_ACCENT&&!d.dark,id+' 必须使用统一主题')
 assert(new Date(d.date).toISOString().slice(0,10)===d.date,id+' 日期无效')
 if(d.featured!=null) assert(Number.isInteger(d.featured)&&d.featured>0&&d.image==='art/hills.webp',id+' 精选信息无效')
 const files=d.pages.map(p=>p.file)
 assert(files.length>=3&&new Set(files).size===files.length,id+' 至少三页，文件名不得重复')
 assert.deepEqual(readdirSync(dir).sort(),['deck.json',...files].sort(),id+' 目录与清单不一致')
 assert(d.pages[0].type==='cover'&&d.pages.at(-1).type==='end'&&d.pages.slice(1,-1).every(p=>!['cover','end'].includes(p.type)),id+' 需要封面和末页练习')
 for(const {file,title,type,tone} of d.pages){
   assert(filled(title)&&/^[a-z0-9-]+\.html$/.test(file),dir+file)
   assert(title.length<=20&&!/[?？!！。.;；，,：:、]$/.test(title),dir+file+' 标题应为 20 字内的名词性短语，不用问句或句末标点')
   assert(Object.hasOwn(TONES,tone||''),dir+file+' 缺少有效的 tone（'+Object.keys(TONES).join('/')+'）')
   const fields=validate(dir+file,type,d)
   const key=headingFor(type)
   assert(key&&fields[key]===title,dir+file+' 页内标题须与 deck.json 的 title 一致')
   pages++
 }
}
assert(pages&&existsSync('public/art/hills.webp'))
console.log('已按统一母版校验 '+ids.length+' 份文稿，共 '+pages+' 页 HTML')