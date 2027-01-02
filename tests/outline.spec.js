import {test,expect} from '@playwright/test'
import {readdirSync,readFileSync} from 'node:fs'

const outlineTab=page=>page.locator('.toc-tab',{hasText:'文字大纲'})
const pagesTab=page=>page.locator('.toc-tab',{hasText:'页面目录'})

test('页面目录与多级文字大纲相互切换并记住视图',async({page})=>{
 await page.goto('/#/focus/4')
 await page.getByTitle('页面目录').click()
 await expect(page.locator('.toc-pages')).toBeVisible()
 await expect(page.locator('.toc-outline')).toHaveCount(0)
 await outlineTab(page).click()
 await expect(page.locator('.toc-outline')).toBeVisible()
 await expect(page.locator('.toc-pages')).toHaveCount(0)
 await expect(page.locator('.toc-outline .outline-item.current .outline-link')).toContainText('物理层的四大接口特性')
 await expect(page.locator('.toc-outline .outline-item.current .outline-point')).toHaveText(['机械特性','电气特性','功能特性','规程特性'])
 const [partX,pageX,pointX]=await Promise.all([
  page.locator('.toc-outline .outline-part-link').first().evaluate(el=>el.getBoundingClientRect().x),
  page.locator('.toc-outline .outline-item .outline-link').first().evaluate(el=>el.getBoundingClientRect().x),
  page.locator('.toc-outline .outline-point').first().evaluate(el=>el.getBoundingClientRect().x)
 ])
 expect(pageX).toBeGreaterThan(partX)
 expect(pointX).toBeGreaterThan(pageX)
 await page.reload()
 await page.getByTitle('页面目录').click()
 await expect(page.locator('.toc-outline')).toBeVisible()
 await pagesTab(page).click()
 await expect(page.locator('.toc-pages')).toBeVisible()
 await expect(page.locator('.toc-pages button.current')).toContainText('物理层的四大接口特性')
})

test('文字大纲定位当前页，可折叠、全部收起并跳转',async({page})=>{
 await page.goto('/#/datalink/50')
 await page.getByTitle('页面目录').click()
 await outlineTab(page).click()
 const nav=page.locator('.toc-outline')
 const current=nav.locator('.outline-item.current .outline-link')
 await expect(current).toContainText('GBN 协议——发送方的三种事件')
 await expect(nav.locator('.outline-item.current .outline-point')).toHaveText(['上层调用','收到确认','超时事件'])
 const box=await nav.evaluate(el=>{
  const cur=el.querySelector('.outline-item.current .outline-link'),a=el.getBoundingClientRect(),b=cur.getBoundingClientRect()
  return {scrollTop:el.scrollTop,visible:b.top>=a.top-1&&b.bottom<=a.bottom+1,centered:Math.abs((b.top+b.bottom)/2-(a.top+a.bottom)/2)<b.height}
 })
 expect(box.scrollTop).toBeGreaterThan(0)
 expect(box.visible).toBe(true)
 expect(box.centered).toBe(true)
 const part=nav.locator('.outline-part.chapter').filter({has:page.locator('.outline-item.current')})
 await part.locator('.outline-head .outline-twist').click()
 await expect(part.locator('.outline-pages')).toBeHidden()
 await expect(current).toBeHidden()
 await part.locator('.outline-head .outline-twist').click()
 await expect(current).toBeVisible()
 await nav.locator('.outline-item.current .outline-twist').click()
 await expect(nav.locator('.outline-item.current .outline-points')).toBeHidden()
 await nav.locator('.outline-item.current .outline-twist').click()
 await expect(nav.locator('.outline-item.current .outline-points')).toBeVisible()
 await nav.locator('.outline-all').click()
 await expect(nav.locator('.outline-all')).toHaveText('展开全部')
 await expect(nav.locator('.outline-pages').first()).toBeHidden()
 await nav.locator('.outline-all').click()
 await expect(nav.locator('.outline-all')).toHaveText('收起全部')
 await expect(current).toBeVisible()
 await expect(nav.locator('.outline-item.current .outline-points')).toBeVisible()
 await nav.locator('.outline-link[data-page="53"]').click()
 await expect(page.getByLabel('页码')).toHaveValue('53')
 await expect(page.locator('.toc')).toHaveCount(0)
 await page.getByTitle('页面目录').click()
 await expect(nav.locator('.outline-item.current .outline-link')).toContainText('GBN 协议——超时重传帧数')
 await nav.locator('.outline-part.chapter .outline-part-link[data-page="4"]').click()
 await expect(page.getByLabel('页码')).toHaveValue('4')
 await page.getByTitle('页面目录').click()
 await expect(nav.locator('.outline-part.chapter .outline-part-link.current')).toContainText('功能与组帧')
 await page.getByTitle('固定目录').click()
 await nav.locator('.outline-item .outline-link[data-page="7"]').click()
 await expect(page.getByLabel('页码')).toHaveValue('7')
 await expect(page.locator('.toc-outline')).toBeVisible()
 await page.locator('.outline-item.current .outline-point').first().click()
 await expect(page.getByLabel('页码')).toHaveValue('7')
})

test('每份文稿的大纲覆盖全部页面并保持三级缩进',async({page})=>{
 for(const id of readdirSync('content')){
  const d=JSON.parse(readFileSync('content/'+id+'/deck.json','utf8'))
  const dividers=d.pages.filter(p=>p.type==='divider').length
  await page.goto('/#/'+id+'/1')
  await page.getByTitle('页面目录').click()
  if(await page.locator('.toc-pages').count())await outlineTab(page).click()
  await expect(page.locator('.toc-outline')).toBeVisible()
  const info=await page.evaluate(()=>{
   const nav=document.querySelector('.toc-outline')
   const parts=[...nav.querySelectorAll('.outline-part')]
   const chapters=parts.filter(p=>p.classList.contains('chapter'))
   const leaves=[...nav.querySelectorAll('.outline-item')]
   const nums=leaves.map(li=>Number(li.querySelector('.outline-link').dataset.page)).sort((a,b)=>a-b)
   const all=[...nums,...chapters.map(c=>Number(c.querySelector('.outline-part-link').dataset.page))].sort((a,b)=>a-b)
   const titles=leaves.map(li=>{
    const a=li.querySelector('.outline-link')
    return {n:Number(a.dataset.page),title:a.title,text:a.innerText}
   })
   return {
    parts:parts.length,chapters:chapters.length,leaves:leaves.length,points:nav.querySelectorAll('.outline-point').length,
    all,titles,bad:/\\\(|\\\)|==|\[\[|\(\(|\*\*/.test(nav.innerText)
   }
  })
  expect(info.chapters,id).toBe(dividers)
  expect(info.leaves,id).toBe(d.pages.length-dividers)
  expect(info.all,id).toEqual(Array.from({length:d.pages.length},(_,i)=>i+1))
  expect(info.points,id).toBeGreaterThan(0)
  expect(info.bad,id).toBe(false)
  for(const {n,title,text} of info.titles){
   expect(title,id).toBe(n+'　'+d.pages[n-1].title)
   expect(text.trim(),id).not.toBe('')
  }
 }
})

test('手机窄屏切换大纲无横向溢出，固定后仍可跳转',async({page})=>{
 await page.setViewportSize({width:390,height:844})
 await page.goto('/#/focus/8')
 await page.getByTitle('页面目录').click()
 await outlineTab(page).click()
 const nav=page.locator('.toc-outline')
 await expect(nav).toBeVisible()
 expect(await nav.evaluate(el=>el.scrollWidth<=el.clientWidth)).toBe(true)
 await expect(nav.locator('.outline-item.current .outline-link')).toContainText('码元')
 await page.getByTitle('固定目录').click()
 await expect(outlineTab(page)).toBeVisible()
 await expect(pagesTab(page)).toBeVisible()
 expect(await page.locator('.toc').evaluate(el=>el.scrollWidth<=el.clientWidth)).toBe(true)
 await nav.locator('.outline-link[data-page="4"]').click()
 await expect(page.getByLabel('页码')).toHaveValue('4')
 await expect(nav).toBeVisible()
 await expect(nav.locator('.outline-item.current .outline-link')).toContainText('物理层的四大接口特性')
})
