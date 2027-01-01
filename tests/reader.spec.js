import {animation} from './menu.js'
import {test,expect} from '@playwright/test'
import {readdirSync,readFileSync} from 'node:fs'
test('演示、目录、连续阅读和进度',async({page})=>{
 await page.goto('/#/focus/3')
 const num=page.getByLabel('页码')
 await expect(num).toHaveValue('3')
 await page.keyboard.press('ArrowRight')
 await expect(num).toHaveValue('4')
 await page.getByTitle('页面目录').click()
 await page.getByTitle('固定目录').click()
 await page.locator('.toc nav button').nth(5).click()
 await expect(num).toHaveValue('6')
 await animation(page,'off')
 await expect(page.locator('.stage .animated')).toHaveCount(0)
 await page.screenshot({path:'.local/example.png'})
 await page.getByTitle('切换连续阅读').click()
 await expect(page.locator('.stage .slide')).toHaveCount(63)
 await page.keyboard.press('End')
 await expect(num).toHaveValue('63')
 await page.getByTitle('切换单页演示').click()
 await page.getByTitle('返回文稿库').click()
 await page.getByText('最近浏览',{exact:true}).first().click()
 await page.locator('.card .open').first().click()
 await expect(num).toHaveValue('63')
})
test('页面目录每次打开都定位到当前页',async({page})=>{
 await page.goto('/#/review/47')
 const nav=page.locator('.toc nav')
 const check=async()=>{
  const info=await nav.evaluate(el=>{
   const cur=el.querySelector('.current'),box=el.getBoundingClientRect(),item=cur.getBoundingClientRect()
   return {index:[...el.children].indexOf(cur)+1,scrollTop:el.scrollTop,visible:item.top>=box.top-1&&item.bottom<=box.bottom+1,centered:Math.abs((item.top+item.bottom)/2-(box.top+box.bottom)/2)<item.height}
  })
  expect(info.index).toBe(47)
  expect(info.scrollTop).toBeGreaterThan(0)
  expect(info.visible).toBe(true)
  expect(info.centered).toBe(true)
 }
 for(let i=0;i<2;i++){
  await page.getByTitle('页面目录').click()
  await expect(nav).toBeVisible()
  await check()
  await page.getByTitle('关闭目录').click()
  await expect(nav).toHaveCount(0)
 }
})
test('逐页验证画布、文字边界、公式与图片',async({page})=>{
 await page.goto('/')
 await page.evaluate(()=>{
  localStorage.setItem('young:mode','"scroll"')
  localStorage.setItem('young:animate','false')
 })
 await page.reload()
 for(const id of readdirSync('content')){
  const d=JSON.parse(readFileSync('content/'+id+'/deck.json'))
  await page.goto('/#/'+id+'/1')
  await expect(page.locator('.reader-top h2')).toHaveText(d.title)
  await expect(page.locator('.stage .slide')).toHaveCount(d.pages.length)
  const errors=await page.locator('.stage .canvas').evaluateAll(async els=>{
   await document.fonts.ready
   await Promise.all([...document.querySelectorAll('.stage img')].map(i=>i.decode().catch(()=>{})))
   return els.flatMap((el,i)=>{
    const r=el.getBoundingClientRect()
    const out=[]
    if(Math.abs(r.width/r.height-16/9)>.002)out.push('ratio')
    if(el.querySelector('.katex-error'))out.push('katex-error')
    if(/\\\(|\\\[/.test(el.innerText))out.push('raw-math')
    for(const n of el.querySelectorAll('[class*="ink-"]')){
     const cs=getComputedStyle(n),ps=getComputedStyle(n.parentElement)
     if(cs.fontSize!==ps.fontSize||cs.fontFamily!==ps.fontFamily)out.push('ink-font')
    }
    for(const n of el.querySelectorAll('.tree p')){
     if(n.querySelector('.katex')&&(n.childNodes.length!==1||n.children.length!==1||!n.firstElementChild.classList.contains('tree-text')))
      out.push([i+1,'tree-math',n.textContent.trim().slice(0,20)])
    }
    for(const n of el.querySelectorAll('section,h1,p,b,li,th,td,footer,small,strong,span')){
     if(n.closest('.katex-mathml')||n.classList.contains('ghost')||(n.tagName==='SECTION'&&n.querySelector('.ghost')))continue
     const range=document.createRange(); range.selectNodeContents(n)
     const b=range.getBoundingClientRect()
     if(!b.width||!b.height)continue
     if(b.bottom>r.bottom+2||b.right>r.right+2||b.top<r.top-2||b.left<r.left-2)out.push([i+1,n.tagName,n.textContent.trim().slice(0,20)])
    }
    for(const n of el.querySelectorAll('.cards article')){
     if(n.scrollHeight>n.clientHeight+2)out.push([i+1,'clipped-card',n.querySelector('h2')?.textContent.trim().slice(0,12)])
    }
    const art=el.querySelector('section > .page-art')
    if(art){
     const a=art.getBoundingClientRect()
     for(const n of el.querySelectorAll('section > *:not(.page-art), section li, section footer, section > p')){
      if(n.closest('.page-art'))continue
      const b=n.getBoundingClientRect()
      if(!b.width||!b.height)continue
      if(Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top)>2&&Math.min(a.right,b.right)-Math.max(a.left,b.left)>2)out.push([i+1,'art-overlap',n.tagName])
     }
    }
    return out
   })
  })
  expect.soft(errors,id).toEqual([])
 }
})
test('手机横竖屏',async({page})=>{
 for(const [width,height] of [[390,844],[844,390]]){
  await page.setViewportSize({width,height})
  await page.goto('/#/focus/14')
  await expect(page.locator('.stage .canvas')).toBeVisible()
  await page.waitForTimeout(300)
  const box=await page.locator('.stage .slide').boundingBox()
  expect(Math.abs(box.width/box.height-16/9)).toBeLessThan(.002)
  expect(box.x+box.width).toBeLessThanOrEqual(width+1)
  await page.screenshot({path:'.local/screen'+width+'.png'})
 }
})