import {test,expect} from '@playwright/test'

test('默认动画模式为自动播放',async({page})=>{
 await page.goto('/#/focus/13')
 await expect(page.getByLabel('动画模式')).toHaveValue('auto')
 await expect(page.locator('.progress')).toContainText('1 / 8 步')
 await expect(page.locator('.progress')).toContainText('2 / 8 步',{timeout:3000})
})
test('按母版分组推进，完成后翻页，动画模式与连续阅读可切换',async({page})=>{
 await page.goto('/#/focus/13')
 await page.getByLabel('动画模式').selectOption('click')
 const slide=page.locator('.stage .slide')
 const step=page.locator('.progress')
 const num=page.getByLabel('页码')
 await expect(page.locator('.reader h2')).toHaveText('计算机网络物理层')
 await expect(num).toHaveValue('13')
 for(let s=1;s<=8;s++){
   await expect(step).toContainText(s+' / 8 步')
   await expect(slide.locator('[data-step="'+s+'"]').first()).toBeVisible()
   if(s<8)await expect(slide.locator('[data-step="'+(s+1)+'"]').first()).toBeHidden()
   await page.keyboard.press('Space')
 }
 await expect(num).toHaveValue('14')
 await expect(step).toContainText('1 / 5 步')
 await slide.click()
 await expect(step).toContainText('2 / 5 步')
 await page.keyboard.press('Home')
 await page.getByLabel('动画模式').selectOption('off')
 await expect(page.locator('.stage .animated')).toHaveCount(0)
 await slide.click()
 await expect(num).toHaveValue('2')
 await expect(slide.locator('.plain')).toBeVisible()
 await page.getByLabel('动画模式').selectOption('auto')
 await expect(slide.locator('.plain')).toBeHidden()
 await expect(slide.locator('.plain')).toBeVisible({timeout:5000})
 await page.getByLabel('动画模式').selectOption('click')
 await expect(slide.locator('.plain')).toBeHidden()
 await page.keyboard.press('Space')
 await page.keyboard.press('Space')
 await expect(slide.locator('.plain')).toBeVisible()
 await page.keyboard.press('Space')
 await expect(num).toHaveValue('3')
 await page.getByTitle('切换连续阅读').click()
 await expect(page.locator('.stage .pending')).toHaveCount(0)
 await expect(page.locator('.stage .slide')).toHaveCount(63)
 await page.keyboard.press('End')
 await expect(num).toHaveValue('63')
})
test('SVG 图解按结构分步出现，不是整图擦除',async({page})=>{
 await page.goto('/#/focus/10')
 await page.getByLabel('动画模式').selectOption('click')
 const svg=page.locator('.stage .slide .svg-box svg').first()
 await expect(svg).toBeVisible()
 const parts=svg.locator('.svg-part')
 const info=await svg.evaluate(el=>{
   const ps=[...el.querySelectorAll('.svg-part')]
   const cs=getComputedStyle(ps[0])
   return {
     count:ps.length,
     delays:new Set(ps.map(p=>p.style.getPropertyValue('--svg-delay'))).size,
     anim:cs.animationName,
     clip:cs.clipPath,
   }
 })
 expect(info.count).toBeGreaterThan(8)
 expect(info.delays).toBeGreaterThan(3)
 expect(info.anim).toBe('svg-part-in')
 expect(info.clip).toBe('none')
 await expect(parts.last()).toHaveCSS('opacity','1',{timeout:3000})
 await page.getByTitle('切换连续阅读').click()
 await expect(page.locator('.stage .svg-box')).toHaveCount(0)
 await expect(page.locator('.stage img[src$=".svg"]').first()).toBeVisible()
})
test('计网理论总复习的 SVG 按知识点讲解顺序播放',async({page})=>{
 await page.goto('/#/review/91')
 await page.getByLabel('动画模式').selectOption('click')
 await page.keyboard.press('Space')
 const svg=page.locator('.stage .slide .svg-box svg').first()
 await expect(svg).toBeVisible()
 const info=await svg.evaluate(el=>{
   const parts=[...el.querySelectorAll('.svg-part')].map(p=>({
     step:Number(p.getAttribute('data-svg-step')),
     delay:parseFloat(p.style.getPropertyValue('--svg-delay')),
   }))
   const steps=[...new Set(parts.map(p=>p.step))].sort((a,b)=>a-b)
   const ranges=steps.map(step=>{
     const ds=parts.filter(p=>p.step===step).map(p=>p.delay)
     return {step,count:ds.length,min:Math.min(...ds),max:Math.max(...ds)}
   })
   return {
     total:parts.length,
     steps,
     counts:Object.fromEntries(ranges.map(r=>[r.step,r.count])),
     monotonic:ranges.every((r,i)=>i===0||ranges[i-1].max<r.min),
     anim:getComputedStyle(el.querySelector('.svg-part')).animationName,
   }
 })
 expect(info.total).toBe(56)
 expect(info.steps).toEqual([1,2,3,4,5,6,7,8,9,10])
 expect(info.counts[1]).toBe(6)
 expect(info.counts[3]).toBe(2)
 expect(info.counts[5]).toBe(3)
 expect(info.monotonic).toBe(true)
 expect(info.anim).toBe('svg-part-in')
 await expect(page.locator('.stage .svg-box svg .svg-part').last()).toHaveCSS('opacity','1',{timeout:4000})
})
test('底部上一页按钮跳过动画并完整显示上一页',async({page})=>{
 await page.goto('/#/focus/13')
 await page.getByLabel('动画模式').selectOption('click')
 await page.getByTitle('下一页').click()
 await expect(page.getByLabel('页码')).toHaveValue('14')
 await expect(page.locator('.progress')).toContainText('1 / 5 步')
 await page.getByTitle('上一页').click()
 await expect(page.getByLabel('页码')).toHaveValue('13')
 await expect(page.locator('.progress')).toContainText('8 / 8 步')
 await expect(page.locator('.stage .animated')).toHaveCount(0)
 await expect(page.locator('.stage .pending')).toHaveCount(0)
 await expect(page.locator('.stage .slide [data-step="8"]').first()).toBeVisible()
 await page.locator('.stage .slide').click()
 await expect(page.getByLabel('页码')).toHaveValue('14')
 await expect(page.locator('.progress')).toContainText('1 / 5 步')
 await expect(page.locator('.stage .animated')).toHaveCount(1)
})
test('鼠标书写与擦除不触发演示',async({page})=>{
 await page.goto('/#/focus/6')
 await page.getByLabel('动画模式').selectOption('click')
 await page.getByTitle('批注工具').click()
 await page.getByTitle('蓝色').click()
 const ink=page.locator('.stage .ink')
 await ink.click()
 await expect(ink.locator('g')).toHaveCount(1)
 await page.getByTitle('橡皮擦').click()
 await ink.click()
 await expect(ink.locator('g')).toHaveCount(0)
 await expect(page.locator('.progress')).toContainText('1 / 6 步')
})
test('触屏轻点推进，滑动跳页',async({browser})=>{
 const page=await browser.newPage({hasTouch:true,viewport:{width:844,height:390}})
 await page.goto('/#/focus/3')
 await page.getByLabel('动画模式').selectOption('click')
 await page.locator('.stage .slide').tap()
 await expect(page.locator('.progress')).toContainText('2 / 4 步')
 const session=await page.context().newCDPSession(page)
 for(const [type,x] of [['touchStart',500],['touchMove',350],['touchEnd',0]]){
  await session.send('Input.dispatchTouchEvent',{type,touchPoints:x?[{x,y:190}]:[]})
 }
 await expect(page.getByLabel('页码')).toHaveValue('4')
 await expect(page.locator('.progress')).toContainText('1 / 6 步')
 await page.close()
})