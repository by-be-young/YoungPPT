import {test,expect} from '@playwright/test'

test('默认动画模式为自动播放',async({page})=>{
 await page.goto('/#/focus/13')
 await expect(page.getByLabel('动画模式')).toHaveValue('auto')
 await expect(page.locator('.progress')).toContainText('1 / 12 步')
 await expect(page.locator('.progress')).toContainText('2 / 12 步',{timeout:3000})
})
test('按母版分组推进，完成后翻页，动画模式与连续阅读可切换',async({page})=>{
 await page.goto('/#/focus/13')
 await page.getByLabel('动画模式').selectOption('click')
 const slide=page.locator('.stage .slide')
 const step=page.locator('.progress')
 const num=page.getByLabel('页码')
 await expect(page.locator('.reader h2')).toHaveText('计算机网络物理层')
 await expect(num).toHaveValue('13')
 const atStage={1:1,2:2,3:3,4:4,5:5,6:6,7:7,8:8}
 for(let s=1;s<=12;s++){
   await expect(step).toContainText(s+' / 12 步')
   const base=atStage[s]
   if(base){
     await expect(slide.locator('[data-step="'+base+'"]:not(.page-art)').first()).toBeVisible()
     if(base<8)await expect(slide.locator('[data-step="'+(base+1)+'"]:not(.page-art)').first()).toBeHidden()
   }
   if(s===1)expect(await slide.locator('svg .svg-part.svg-pending').count()).toBeGreaterThan(0)
   if(s===8){
     await expect(slide.locator('.page-art')).toHaveClass(/pending/)
     expect(await slide.locator('svg .svg-part.svg-pending').count()).toBeGreaterThan(0)
   }
   if(s===9){
     await expect(slide.locator('.page-art')).not.toHaveClass(/pending/)
     const counts=await slide.evaluate(el=>({
       all:el.querySelectorAll('.svg-part').length,
       pending:el.querySelectorAll('.svg-part.svg-pending').length,
     }))
     expect(counts.pending).toBe(counts.all)
   }
   if(s===12)expect(await slide.locator('svg .svg-part.svg-pending').count()).toBe(0)
   await page.keyboard.press('Space')
 }
 await expect(num).toHaveValue('14')
 await expect(step).toContainText('1 / 9 步')
 await slide.click()
 await expect(step).toContainText('2 / 9 步')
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
test('页末图解在主内容动画结束后再逐逻辑步展开',async({page})=>{
 await page.goto('/#/focus/10')
 await page.getByLabel('动画模式').selectOption('click')
 const progress=page.locator('.progress')
 await expect(progress).toContainText('1 / 9 步')
 const svg=page.locator('.stage .slide .svg-box svg').first()
 await expect(svg).toBeAttached()
 const parts=svg.locator('.svg-part')
 await expect(parts.first()).toHaveClass(/svg-pending/)
 const initial=await svg.evaluate(el=>{
   const ps=[...el.querySelectorAll('.svg-part')]
   return {
     count:ps.length,
     allPending:ps.every(p=>p.classList.contains('svg-pending')),
     anim:getComputedStyle(ps[0]).animationName,
     delays:new Set(ps.map(p=>p.style.getPropertyValue('--svg-delay'))).size,
   }
 })
 expect(initial.count).toBeGreaterThan(8)
 expect(initial.allPending).toBe(true)
 expect(initial.anim).toBe('none')
 expect(initial.delays).toBeGreaterThan(1)

 // 主内容的表格行逐行出现；页末图解条不提前显示
 for(let s=2;s<=5;s++){
   await page.keyboard.press('Space')
   await expect(progress).toContainText(s+' / 9 步')
 }
 await expect(page.locator('.stage .slide [data-step="5"]:not(.page-art)').first()).toBeVisible()
 await expect(page.locator('.stage .slide .page-art')).toHaveClass(/pending/)
 expect(await parts.count()).toBe(initial.count)
 expect(await svg.locator('.svg-part.svg-pending').count()).toBe(initial.count)

 // 第 6 步只出现页末图容器，图内逻辑步仍全部隐藏
 await page.keyboard.press('Space')
 await expect(progress).toContainText('6 / 9 步')
 await expect(page.locator('.stage .slide .page-art')).not.toHaveClass(/pending/)
 await expect(svg).toBeVisible()
 expect(await svg.locator('.svg-part.svg-pending').count()).toBe(initial.count)

 // 第 7 步才出现 SVG 第 1 个逻辑步，且不是整图一起出现
 await page.keyboard.press('Space')
 await expect(progress).toContainText('7 / 9 步')
 const info=await svg.evaluate(el=>{
   const ps=[...el.querySelectorAll('.svg-part')]
   const vis=ps.filter(p=>!p.classList.contains('svg-pending'))
   const hidden=ps.filter(p=>p.classList.contains('svg-pending'))
   const cs=getComputedStyle(vis[0])
   return {
     total:ps.length,
     visible:vis.length,
     visibleSteps:[...new Set(vis.map(p=>p.getAttribute('data-svg-step')))],
     hiddenSteps:[...new Set(hidden.map(p=>p.getAttribute('data-svg-step')))],
     anim:cs.animationName,
     clip:cs.clipPath,
     hiddenVisibility:getComputedStyle(hidden[0]).visibility,
   }
 })
 expect(info.visible).toBeLessThan(info.total)
 expect(info.visibleSteps).toEqual(['1'])
 expect(info.hiddenSteps.length).toBeGreaterThan(0)
 expect(info.anim).toBe('svg-part-in')
 expect(info.clip).toBe('none')
 expect(info.hiddenVisibility).toBe('hidden')

 await page.keyboard.press('Space')
 await expect(progress).toContainText('8 / 9 步')
 const second=await svg.evaluate(el=>{
   const vis=[...el.querySelectorAll('.svg-part:not(.svg-pending)')]
   return [...new Set(vis.map(p=>p.getAttribute('data-svg-step')))].sort()
 })
 expect(second).toEqual(['1','2'])
 await page.getByTitle('切换连续阅读').click()
 await expect(page.locator('.stage .svg-box')).toHaveCount(0)
 await expect(page.locator('.stage img[src$=".svg"]').first()).toBeVisible()
})
test('计网理论总复习的 SVG 按知识点顺序手动分步播放',async({page})=>{
 await page.goto('/#/review/106')
 await page.getByLabel('动画模式').selectOption('click')
 const progress=page.locator('.progress')
 await expect(progress).toContainText('1 / 16 步')
 const svg=page.locator('.stage .slide .svg-box svg').first()
 await expect(svg).toBeAttached()
 const info=await svg.evaluate(el=>{
   const parts=[...el.querySelectorAll('.svg-part')].map(p=>({
     step:Number(p.getAttribute('data-svg-step')),
     delay:parseFloat(p.style.getPropertyValue('--svg-delay')),
     pending:p.classList.contains('svg-pending'),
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
     relative:ranges.every(r=>r.min===0&&r.max<120),
     allPending:parts.every(p=>p.pending),
     anim:getComputedStyle(el.querySelector('.svg-part')).animationName,
   }
 })
 expect(info.total).toBe(56)
 expect(info.steps).toEqual([1,2,3,4,5,6,7,8,9,10])
 expect(info.counts[1]).toBe(6)
 expect(info.counts[3]).toBe(2)
 expect(info.counts[5]).toBe(3)
 expect(info.relative).toBe(true)
 expect(info.allPending).toBe(true)
 expect(info.anim).toBe('none')

 // 第 2 步先出现图容器，图内逻辑步仍保持隐藏；再点一次才出现第 1 个逻辑步
 await page.keyboard.press('Space')
 await expect(progress).toContainText('2 / 16 步')
 await expect(page.locator('.stage .slide figure')).not.toHaveClass(/pending/)
 await expect(svg).toBeVisible()
 await expect(svg.locator('.svg-part.svg-pending')).toHaveCount(56)
 await page.keyboard.press('Space')
 await expect(progress).toContainText('3 / 16 步')
 const first=await svg.evaluate(el=>{
   const vis=[...el.querySelectorAll('.svg-part:not(.svg-pending)')]
   return {
     steps:[...new Set(vis.map(p=>p.getAttribute('data-svg-step')))],
     count:vis.length,
     anim:getComputedStyle(vis[0]).animationName,
   }
 })
 expect(first.steps).toEqual(['1'])
 expect(first.count).toBe(6)
 expect(first.anim).toBe('svg-part-in')
 await page.keyboard.press('Space')
 await expect(progress).toContainText('4 / 16 步')
 const second=await svg.evaluate(el=>[...new Set([...el.querySelectorAll('.svg-part:not(.svg-pending)')].map(p=>p.getAttribute('data-svg-step')))].sort())
 expect(second).toEqual(['1','2'])

 // 全部 10 个 SVG 逻辑步走完之前，下一组正文不提前出现
 for(let s=5;s<=12;s++){
   await page.keyboard.press('Space')
   await expect(progress).toContainText(s+' / 16 步')
 }
 await expect(svg.locator('.svg-part.svg-pending')).toHaveCount(0)
 await expect(page.locator('.stage .slide .points [data-step="3"]').first()).toHaveClass(/pending/)
 await page.keyboard.press('Space')
 await expect(progress).toContainText('13 / 16 步')
 await expect(page.locator('.stage .slide .points [data-step="3"]').first()).not.toHaveClass(/pending/)
})
test('上一步会收回当前 SVG 逻辑步并支持再次播放',async({page})=>{
 await page.goto('/#/review/106')
 await page.getByLabel('动画模式').selectOption('click')
 const progress=page.locator('.progress')
 await expect(progress).toContainText('1 / 16 步')
 for(let i=0;i<4;i++)await page.keyboard.press('Space')
 await expect(progress).toContainText('5 / 16 步')
 const svg=page.locator('.stage .slide .svg-box svg').first()
 await page.locator('.stage .slide').click({button:'right'})
 await page.getByRole('menuitem',{name:'上一步'}).click()
 await expect(progress).toContainText('4 / 16 步')
 const back=await svg.evaluate(el=>{
   const vis=[...el.querySelectorAll('.svg-part:not(.svg-pending)')]
   const hidden=[...el.querySelectorAll('.svg-part[data-svg-step="3"]')]
   return {
     steps:[...new Set(vis.map(p=>p.getAttribute('data-svg-step')))].sort(),
     hiddenCount:hidden.length,
     hiddenVisibility:getComputedStyle(hidden[0]).visibility,
   }
 })
 expect(back.steps).toEqual(['1','2'])
 expect(back.hiddenCount).toBe(2)
 expect(back.hiddenVisibility).toBe('hidden')
 await page.keyboard.press('Space')
 await expect(progress).toContainText('5 / 16 步')
 const forward=await svg.evaluate(el=>{
   const now=[...el.querySelectorAll('.svg-part[data-svg-step="3"]')]
   return {anim:getComputedStyle(now[0]).animationName,visibility:getComputedStyle(now[0]).visibility}
 })
 expect(forward.anim).toBe('svg-part-in')
 expect(forward.visibility).toBe('visible')
})
test('自动播放时 SVG 每个逻辑步单独推进',async({page})=>{
 await page.goto('/#/review/106')
 const progress=page.locator('.progress')
 await expect(progress).toContainText('1 / 16 步')
 const svg=page.locator('.stage .slide .svg-box svg').first()
 await expect(svg).toBeVisible()
 await expect(progress).toContainText('2 / 16 步',{timeout:3500})
 await expect(svg.locator('.svg-part.svg-pending')).toHaveCount(56)
 await expect(progress).toContainText('3 / 16 步',{timeout:3500})
 const info=await svg.evaluate(el=>{
   const ps=[...el.querySelectorAll('.svg-part')]
   const vis=ps.filter(p=>!p.classList.contains('svg-pending'))
   return {
     steps:[...new Set(vis.map(p=>p.getAttribute('data-svg-step')))],
     pending:ps.filter(p=>p.classList.contains('svg-pending')).length,
     anim:getComputedStyle(vis[0]).animationName,
   }
 })
 expect(info.steps).toEqual(['1'])
 expect(info.pending).toBe(50)
 expect(info.anim).toBe('svg-part-in')
})
test('上一页跳过 SVG 分步并完整显示整页',async({page})=>{
 await page.goto('/#/review/106')
 await page.getByLabel('动画模式').selectOption('click')
 const progress=page.locator('.progress')
 await expect(progress).toContainText('1 / 16 步')
 await page.getByTitle('下一页').click()
 await expect(page.getByLabel('页码')).toHaveValue('107')
 await expect(progress).toContainText('步')
 await page.getByTitle('上一页').click()
 await expect(page.getByLabel('页码')).toHaveValue('106')
 await expect(progress).toContainText('16 / 16 步')
 await expect(page.locator('.stage .animated')).toHaveCount(0)
 await expect(page.locator('.stage .pending')).toHaveCount(0)
 await expect(page.locator('.stage .svg-box')).toHaveCount(0)
 await expect(page.locator('.stage .slide img[src$=".svg"]').first()).toBeVisible()
 await page.locator('.stage .slide').click()
 await expect(page.getByLabel('页码')).toHaveValue('107')
})
test('底部上一页按钮跳过动画并完整显示上一页',async({page})=>{
 await page.goto('/#/focus/13')
 await page.getByLabel('动画模式').selectOption('click')
 await page.getByTitle('下一页').click()
 await expect(page.getByLabel('页码')).toHaveValue('14')
 await expect(page.locator('.progress')).toContainText('1 / 9 步')
 await page.getByTitle('上一页').click()
 await expect(page.getByLabel('页码')).toHaveValue('13')
 await expect(page.locator('.progress')).toContainText('12 / 12 步')
 await expect(page.locator('.stage .animated')).toHaveCount(0)
 await expect(page.locator('.stage .pending')).toHaveCount(0)
 await expect(page.locator('.stage .slide [data-step="8"]').first()).toBeVisible()
 await page.locator('.stage .slide').click()
 await expect(page.getByLabel('页码')).toHaveValue('14')
 await expect(page.locator('.progress')).toContainText('1 / 9 步')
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
 await expect(page.locator('.progress')).toContainText('1 / 11 步')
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