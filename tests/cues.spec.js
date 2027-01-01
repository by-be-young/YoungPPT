import {test,expect} from '@playwright/test'
import {readFileSync} from 'node:fs'
import {animation} from './menu.js'
import {checkPlan,inspectPage} from '../scripts/teaching.js'

test('临时提示模板可复用，拒绝无效锚点、越序、重复、末步和内联内容',()=>{
 const cues=JSON.parse(readFileSync('templates/cues.json'))
 const info=inspectPage('content/template-guide/example.html')
 const check=cues=>checkPlan({file:'example.html',type:'example',teaching:{cues}},info,new Set())
 expect(()=>check(cues)).not.toThrow()
 for(const invalid of [
  [],[null],[{kind:'html',at:1}],[{...cues[0],style:'color:red'}],[cues[0],cues[0]],
  [{...cues[0],target:'不存在'}],[{...cues[1],at:1}],[{...cues[2],from:'代入'}],
  [{...cues[3],at:5}],[{...cues[3],text:'<img>'}],[{...cues[3],text:'字'.repeat(19)}]
 ])expect(()=>check(invalid)).toThrow()
})

test('例题切换提示，回退重现，静态和连续阅读无残留',async({page})=>{
 await page.goto('/#/template-guide/29')
 await animation(page,'click')
 const s=page.locator('.stage .slide'),cue=s.locator('.cue')
 await expect(s.locator('[data-cue="ring"]')).toHaveText('已知量')
 await s.click()
 await expect(s.locator('[data-cue="underline"]')).toHaveText('目标单位')
 await s.click()
 await expect(cue.locator('.cue-dot')).toBeVisible()
 await s.click()
 await expect(cue).toHaveText('换一种方法验算')
 await s.click()
 await expect(cue).toHaveCount(0)
 await s.click({button:'right'})
 await page.getByRole('menuitem',{name:'上一步'}).click()
 await expect(cue).toHaveText('换一种方法验算')
 await page.getByTitle('下一页',{exact:true}).click()
 await page.getByTitle('上一页',{exact:true}).click()
 await expect(cue).toHaveCount(0)
 await animation(page,'off')
 await expect(cue).toHaveCount(0)
 await animation(page,'click')
 await page.getByTitle('切换连续阅读').click()
 await expect(s.locator('.cue,[data-cue]')).toHaveCount(0)
})

test('自动播放按合并组和图解步骤清除临时提示',async({page})=>{
 await page.clock.install()
 await page.goto('/#/network/8')
 const slide=page.locator('.stage .slide')
 await expect(page.locator('.progress')).toContainText('1 / 8 步')
 for(let i=1;i<5;i++)await slide.click()
 await expect(slide.locator('[data-cue]')).toHaveText('控制平面')
 await page.clock.fastForward(4250)
 await expect(slide.locator('.cue')).toHaveCount(0)
 await page.clock.fastForward(1300)
 await expect(slide.locator('.cue-dot')).toBeVisible()
 await page.clock.fastForward(4250)
 await expect(slide.locator('.cue')).toHaveCount(0)
})

test('横屏移动圆点对齐已展示的短语，减弱动态只显示落点',async({page})=>{
 await page.setViewportSize({width:844,height:390})
 await page.emulateMedia({reducedMotion:'reduce'})
 await page.goto('/#/review/130')
 await animation(page,'click')
 const s=page.locator('.stage .slide')
 await s.click()
 await expect(s.locator('.cue-dot')).toBeVisible()
 const result=await s.evaluate(async el=>{
  await document.fonts.ready
  for(const a of el.getAnimations({subtree:true}))if(a.effect.getTiming().iterations!==Infinity)a.finish()
  const dot=el.querySelector('.cue-dot'),d=dot.getBoundingClientRect()
  const words=[...el.querySelectorAll('.cue-anchor')]
  const b=words.find(n=>n.textContent==='1 MSS').getBoundingClientRect()
  return {lines:words.map(n=>n.getClientRects().length),animation:getComputedStyle(dot).animationName,
   dx:Math.abs(d.x+d.width/2-b.x-b.width/2),dy:Math.abs(d.y+d.height/2-b.bottom)}
 })
 expect(result.lines).toEqual([1,1])
 expect(result.animation).toBe('none')
 expect(result.dx).toBeLessThan(3)
 expect(result.dy).toBeLessThan(6)
})
