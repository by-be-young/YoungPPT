import {test,expect} from '@playwright/test'
test('模拟手写笔不触发翻页，支持缩放、擦除、保存与导出',async({page})=>{
 await page.goto('/#/focus/2')
 const pen=await page.context().newCDPSession(page)
 const send=(type,x,y,pressed)=>pen.send('Input.dispatchMouseEvent',{type,pointerType:'pen',x,y,button:type==='mouseMoved'?'none':'left',buttons:pressed?1:0,clickCount:type==='mouseMoved'?0:1,force:pressed?.5:0})
 async function draw(locator,dx){
   const r=await locator.boundingBox()
   const x=r.x+r.width/2,y=r.y+r.height/2
   await send('mouseMoved',x,y,false)
   await send('mousePressed',x,y,true)
   await send('mouseMoved',x+dx,y+dx/2,true)
   await send('mouseReleased',x+dx,y+dx/2,false)
 }
 const ink=page.locator('.stage .ink')
 await expect(ink).toBeVisible()
 await draw(page.getByTitle('下一页'),0)
 await expect(page.getByLabel('页码')).toHaveValue('2')
 await draw(ink,110)
 await expect(ink.locator('g')).toHaveCount(1)
 const points=await ink.locator('polyline').first().getAttribute('points')
 await page.getByTitle('批注工具').click()
 await page.getByTitle('保存全部笔迹到本地').click()
 await page.reload()
 await page.setViewportSize({width:980,height:820})
 await expect(ink.locator('polyline').first()).toHaveAttribute('points',points)
 await page.getByTitle('下一页').click()
 await expect(ink.locator('g')).toHaveCount(0)
 await page.getByTitle('上一页').click()
 await page.getByTitle('批注工具').click()
 const download=page.waitForEvent('download')
 await page.getByTitle('导出本页笔迹 SVG').click()
 expect((await download).suggestedFilename()).toBe('focus-look.svg')
 await page.getByTitle('橡皮擦').click()
 await draw(ink,10)
 await expect(ink.locator('g')).toHaveCount(0)
 await page.getByTitle('撤销').click()
 await expect(ink.locator('g')).toHaveCount(1)
 await page.getByTitle('清空本页').click()
 await page.getByTitle('保存全部笔迹到本地').click()
 await page.reload()
 await expect(ink.locator('g')).toHaveCount(0)
})

test('短横下一笔可写，丢失 pointerup 后能恢复',async({page})=>{
 await page.goto('/#/focus/44')
 await page.evaluate(()=>localStorage.clear())
 await page.reload()
 const pen=await page.context().newCDPSession(page)
 const send=(type,x,y,pressed)=>pen.send('Input.dispatchMouseEvent',{type,pointerType:'pen',x,y,button:type==='mouseMoved'?'none':'left',buttons:pressed?1:0,clickCount:type==='mouseMoved'?0:1,force:pressed?.5:0})
 const ink=page.locator('.stage .ink')
 const r=await ink.boundingBox(),x=r.x+r.width/2,y=r.y+r.height/2
 async function drawShortHorizontal(oy){
   await send('mouseMoved',x,y+oy,false)
   await send('mousePressed',x,y+oy,true)
   await send('mouseMoved',x+14,y+oy,true)
   await send('mouseMoved',x+28,y+oy,true)
   await send('mouseReleased',x+28,y+oy,false)
 }
 await drawShortHorizontal(0)
 await expect(ink.locator('g')).toHaveCount(1)
 await send('mouseMoved',x+90,y+40,false)
 await send('mousePressed',x+90,y+40,true)
 await send('mouseMoved',x+130,y+65,true)
 await send('mouseReleased',x+130,y+65,false)
 await expect(ink.locator('g')).toHaveCount(2)
 await page.evaluate(({x,y})=>{
   const svg=document.querySelector('.stage .ink')
   const fire=(type,dx,dy,buttons)=>svg.dispatchEvent(new PointerEvent(type,{bubbles:true,cancelable:true,isPrimary:true,pointerId:91,pointerType:'pen',button:type==='pointermove'?0:0,buttons,clientX:x+dx,clientY:y+dy}))
   fire('pointerdown',0,0,1)
   fire('pointermove',12,0,1)
   fire('pointerdown',100,20,1)
   fire('pointermove',140,40,1)
   fire('pointerup',160,50,0)
 },{x,y})
 await expect(ink.locator('g')).toHaveCount(4)
})

test('短笔画紧接下一笔不受迟到的 lostpointercapture 影响',async({page})=>{
 await page.goto('/#/focus/44')
 await page.evaluate(()=>localStorage.clear())
 await page.reload()
 const pen=await page.context().newCDPSession(page)
 const send=(type,x,y,pressed)=>pen.send('Input.dispatchMouseEvent',{type,pointerType:'pen',x,y,button:type==='mouseMoved'?'none':'left',buttons:pressed?1:0,clickCount:type==='mouseMoved'?0:1,force:pressed?.5:0})
 const ink=page.locator('.stage .ink')
 const r=await ink.boundingBox(),x=r.x+r.width/2,y=r.y+r.height/2
 for(let i=0;i<5;i++){
  const sx=x-160+i*70
  await send('mouseMoved',sx,y,false)
  await send('mousePressed',sx,y,true)
  await send('mouseMoved',sx+1,y+1,true)
  await send('mouseReleased',sx+1,y+1,false)
  await send('mouseMoved',sx+20,y+40,false)
  await send('mousePressed',sx+20,y+40,true)
  await send('mouseMoved',sx+80,y+70,true)
  await send('mouseReleased',sx+80,y+70,false)
  await expect(ink.locator('g')).toHaveCount((i+1)*2)
 }
 await page.evaluate(({x,y})=>{
  const svg=document.querySelector('.stage .ink')
  const fire=(type,dx,dy,buttons)=>svg.dispatchEvent(new PointerEvent(type,{bubbles:true,cancelable:true,isPrimary:true,pointerId:71,pointerType:'pen',button:0,buttons,clientX:x+dx,clientY:y+dy}))
  fire('pointerdown',0,0,1)
  fire('pointermove',6,0,1)
  fire('pointerup',6,0,0)
  fire('pointerdown',100,0,1)
  fire('lostpointercapture',100,0,0)
  fire('pointermove',180,45,1)
  fire('pointerup',180,45,0)
 },{x,y})
 await expect(ink.locator('g')).toHaveCount(12)
 const points=await ink.locator('polyline').last().getAttribute('points')
 expect(new Set(points.trim().split(' ')).size).toBeGreaterThan(1)
})

test('iPad Scribble 防护：书写区拦截触控默认行为，连续阅读未批注仍可手指滚动',async({browser})=>{
 const page=await browser.newPage({hasTouch:true,viewport:{width:844,height:390}})
 await page.goto('/#/focus/44')
 await page.evaluate(()=>localStorage.clear())
 await page.reload()
 const box=await page.locator('.stage .ink').boundingBox()
 const x=box.x+box.width/2,y=box.y+box.height/2
 const watch=()=>page.evaluate(()=>{
  window.__touchDefaults=[]
  document.querySelectorAll('.stage .ink').forEach(svg=>{
   for(const type of ['touchstart','touchmove']) svg.addEventListener(type,e=>window.__touchDefaults.push([type,e.defaultPrevented]),false)
  })
 })
 const session=await page.context().newCDPSession(page)
 const touch=async(type,dx=0)=>{
  await session.send('Input.dispatchTouchEvent',{type,touchPoints:type==='touchEnd'?[]:[{x:x+dx,y}]})
 }
 const swipe=async(dx=12)=>{
  await touch('touchStart'); await touch('touchMove',dx); await touch('touchEnd')
  return page.evaluate(()=>window.__touchDefaults)
 }
 await watch()
 let events=await swipe()
 expect(events.length).toBeGreaterThan(0)
 expect(events.every(([,prevented])=>prevented)).toBe(true)

 await page.getByTitle('切换连续阅读').click()
 await watch()
 events=await swipe(4)
 expect(events.some(([,prevented])=>!prevented)).toBe(true)

 await page.getByTitle('批注工具').click()
 await page.getByTitle('鼠标或手指书写').click()
 await watch()
 events=await swipe()
 expect(events.length).toBeGreaterThan(0)
 expect(events.every(([,prevented])=>prevented)).toBe(true)

 await page.getByTitle('收起并恢复手势').click()
 const penPrevented=await page.evaluate(({x,y})=>{
  const svg=[...document.querySelectorAll('.stage .ink')].find(el=>{
   const r=el.getBoundingClientRect()
   return x>=r.left&&x<=r.right&&y>=r.top&&y<=r.bottom
  }) || document.querySelector('.stage .ink')
  svg.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true,cancelable:true,isPrimary:true,pointerId:91,pointerType:'pen',button:0,buttons:1,clientX:x,clientY:y}))
  svg.dispatchEvent(new PointerEvent('pointerup',{bubbles:true,cancelable:true,isPrimary:true,pointerId:91,pointerType:'pen',button:0,buttons:0,clientX:x,clientY:y}))
  const e=new TouchEvent('touchstart',{bubbles:true,cancelable:true})
  svg.dispatchEvent(e)
  return e.defaultPrevented
 },{x,y})
 expect(penPrevented).toBe(true)
 await page.close()
})