import {test,expect} from '@playwright/test'
import {readFileSync,mkdtempSync,mkdirSync,symlinkSync,rmSync,existsSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {resolve,join} from 'node:path'
import {execFileSync} from 'node:child_process'
import {validate} from '../scripts/template.js'

test('拦截结构漂移、漏填、独立配色和不一致的数据',()=>{
 for(const [type,a,b] of [
   ['example','推导','结论'],['table','scope="col"',''],['map',' · ',' / '],
   ['example','data-step="4"','data-step="2"'],['concept','system.jpg','system.svg'],
   ['concept','data-step','style="color:red"'],['end','设计','{{未完成}}'],['chart','max="10"','max="7"']
 ]){
   const path='content/system/'+(type==='concept'?'look':type)+'.html'
   const html=readFileSync(path,'utf8')
   expect(()=>validate(path,type,{},html)).not.toThrow()
   expect(()=>validate(path,type,{},html.replace(a,b))).toThrow()
 }
})
test('新建和插页命令不会覆盖同名文件',()=>{
 const cwd=mkdtempSync(join(tmpdir(),'youngppt-'))
 try{
  mkdirSync(join(cwd,'content'))
  symlinkSync(resolve('templates'),join(cwd,'templates'),'junction')
  const cli=(...args)=>execFileSync(process.execPath,[resolve('scripts/content.js'),...args],{cwd,stdio:'pipe'})
  cli('new','unit','测试','学习方法')
  cli('page','unit','example','one','练习一')
  expect(existsSync(join(cwd,'content/unit/one.html'))).toBeTruthy()
  expect(()=>cli('page','unit','table','one','练习二')).toThrow()
  expect(JSON.parse(readFileSync(join(cwd,'content/unit/deck.json'))).pages.map(p=>p.type)).toEqual(['cover','concept','example','end'])
 }finally{rmSync(cwd,{recursive:true,force:true})}
})
