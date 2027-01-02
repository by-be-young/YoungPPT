import {test,expect} from '@playwright/test'
import {readFileSync,readdirSync,mkdtempSync,mkdirSync,symlinkSync,rmSync,existsSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {resolve,join} from 'node:path'
import {execFileSync} from 'node:child_process'
import {validate} from '../scripts/template.js'

test('拦截结构漂移、漏填、非法公式、独立配色和不一致的数据',()=>{
 for(const [type,file,a,b] of [
   ['example','rate-example.html','推导','结论'],
   ['example','rate-example.html','data-step="4"','data-step="2"'],
   ['table','serial-parallel.html','scope="col"','scope=""'],
   ['map','map.html',' · ',' / '],
   ['formula','rate.html','口诀','备注'],
   ['chart','rate-chart.html','max="5000"','max="3000"'],
   ['concept','look.html','art/fiber.jpg','art/fiber.svg'],
   ['figure','model.html','art/model.svg','art/nope.svg'],
   ['formula','rate.html','\\(R_B\\)','$R_B$'],
   ['formula','rate.html','\\(R_B\\)','\\(\\frac{1\\)'],
   ['concept','look.html','data-anim="fade"','style="color:red"'],
   ['end','end.html','最后一比特的到达时刻','{{未完成}}'],
   ['terms','interfaces.html','data-anim="spotlight"','data-anim="up"'],
   ['chart4','chart4.html','value="25"','value="125"'],
 ]){
   const path=(type==='chart4'?'content/template-guide/':'content/focus/')+file
   const html=readFileSync(path,'utf8')
   expect(()=>validate(path,type,{},html)).not.toThrow()
   expect(()=>validate(path,type,{},html.replace(a,b))).toThrow()
 }
})
test('文稿模板覆盖全部 41 种母版结构与点数变体',()=>{
 const templates=readdirSync('templates').filter(f=>f.endsWith('.html')).map(f=>f.slice(0,-5)).sort()
 const deck=JSON.parse(readFileSync('content/template-guide/deck.json','utf8'))
 const used=[...new Set(deck.pages.map(p=>p.type))].sort()
 expect(templates.length).toBe(41)
 expect(used).toEqual(templates)
 expect(deck.category).toBe('示例文稿')
 for(const p of deck.pages){
  const path='content/template-guide/'+p.file
  const fields=validate(path,p.type,deck)
  expect(Object.values(fields).join('')).toMatch(/【|占位/)
 }
 const focus=JSON.parse(readFileSync('content/focus/deck.json','utf8'))
 expect(focus.category).toBe('计网')
})
test('可选 page-art 图解条接受合法附件并拦截非法改动',()=>{
 const path='content/focus/rate.html'
 const html=readFileSync(path,'utf8').replace(/[ \t]*<figure class="page-art"[\s\S]*?<\/figure>\s*/g,'')
 const block='<figure class="page-art" data-step="1" data-anim="zoom"><img src="art/model.svg" alt="数据通信系统模型示意"><figcaption>圈出的传输路径对应本页的速率换算关系。</figcaption></figure>'
 const withArt=html.replace('</section>',block+'</section>')
 expect(()=>validate(path,'formula',{},withArt)).not.toThrow()
 for(const bad of [
  block.replace('art/model.svg','art/nope.svg'),
  block.replace('art/model.svg','https://example.com/a.svg'),
  block.replace('alt="数据通信系统模型示意"','alt=""'),
  block.replace('figcaption>圈出的传输路径对应本页的速率换算关系。','figcaption></figcaption>'),
  block.replace('data-step="1"','data-step="9"'),
  block.replace('class="page-art"','class="page-art" style="color:red"'),
  block+block,
 ]) expect(()=>validate(path,'formula',{},html.replace('</section>',bad+'</section>'))).toThrow()
 const concept=readFileSync('content/focus/look.html','utf8')
 expect(()=>validate('content/focus/look.html','concept',{},concept.replace('</section>',block+'</section>'))).toThrow()
})
test('可选承接问题栏位接受合法前置句并拦截非法改动',()=>{
 for(const [type,file] of [['term','term.html'],['terms3','terms3.html'],['figure','model.html'],['table','serial-parallel.html'],['flow','flow.html'],['formula','rate.html']]){
  const path=(type==='term'||type==='terms3')?'content/template-guide/'+file:'content/focus/'+file
  const html=readFileSync(path,'utf8')
  const lead='\n  <p class="precede" data-step="1" data-anim="up"><b>承接问题</b>【承接问题】上一页留下了什么问题，本页为什么需要它。</p>'
  const withLead=html.replace('</h1>','</h1>'+lead)
  expect(withLead).not.toBe(html)
  expect(()=>validate(path,type,{},withLead)).not.toThrow()
  for(const bad of [
   withLead.replace('data-anim="up"','data-anim="left"'),
   withLead.replace('data-step="1"','data-step="2"'),
   withLead.replace('【承接问题】上一页留下了什么问题，本页为什么需要它。',''),
   withLead.replace('class="precede"','class="precede" style="color:red"'),
  ]) expect(()=>validate(path,type,{},bad)).toThrow()
 }
 const concept=readFileSync('content/focus/look.html','utf8')
 const block='<p class="precede" data-step="1" data-anim="up"><b>承接问题</b>上一页留下了什么问题。</p>'
 expect(()=>validate('content/focus/look.html','concept',{},concept.replace('</h1>','</h1>'+block))).toThrow()
})

test('新建和插页命令不会覆盖同名文件，且可指定莫兰迪主色',()=>{
 const cwd=mkdtempSync(join(tmpdir(),'youngppt-'))
 try{
  mkdirSync(join(cwd,'content'))
  symlinkSync(resolve('templates'),join(cwd,'templates'),'junction')
  const cli=(...args)=>execFileSync(process.execPath,[resolve('scripts/content.js'),...args],{cwd,stdio:'pipe'})
  cli('new','unit','测试','学习方法')
  cli('page','unit','example','one','练习一','blue')
  expect(existsSync(join(cwd,'content/unit/one.html'))).toBeTruthy()
  expect(()=>cli('page','unit','table','one','练习二')).toThrow()
  expect(()=>cli('page','unit','table','two','练习二','neon')).toThrow()
  const deck=JSON.parse(readFileSync(join(cwd,'content/unit/deck.json')))
  expect(deck.pages.map(p=>p.type)).toEqual(['cover','concept','example','end'])
  expect(deck.pages.map(p=>p.tone)).toEqual(['sage','sage','blue','sage'])
  expect(readFileSync(join(cwd,'content/unit/one.html'),'utf8')).toContain('data-step="4"')
  cli('new','trial','探究','学习方法','--bare')
  cli('page','trial','recall','check','复习——条件迁移','blue')
  cli('page','trial','inquiry1','case','探究——观察','--before','check.html')
  expect(()=>cli('page','trial','inquiry','bad','错误','--before','missing.html')).toThrow()
  expect(existsSync(join(cwd,'content/trial/bad.html'))).toBeFalsy()
  expect(JSON.parse(readFileSync(join(cwd,'content/trial/deck.json'))).pages.map(p=>p.type)).toEqual(['cover','inquiry1','recall','end'])
  cli('page','trial','practice','try','练习——条件','--needs','case.html','--before','check.html')
  cli('page','trial','recall','again','复习——辨错','--revisit','case.html,try.html')
  const pages=JSON.parse(readFileSync(join(cwd,'content/trial/deck.json'))).pages
  expect(pages[2].teaching.needs).toEqual(['case.html'])
  expect(pages.at(-2).teaching.revisit).toEqual(['case.html','try.html'])
  expect(()=>cli('page','trial','recall','early','复习——边界','--before','try.html','--revisit','again.html')).toThrow()
  expect(existsSync(join(cwd,'content/trial/early.html'))).toBeFalsy()
 }finally{rmSync(cwd,{recursive:true,force:true})}
})
