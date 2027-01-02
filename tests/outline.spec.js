import {test,expect} from '@playwright/test'
import {readdirSync,readFileSync} from 'node:fs'

const outlineTab=page=>page.locator('.toc-tab',{hasText:'文字大纲'})
const pagesTab=page=>page.locator('.toc-tab',{hasText:'页面目录'})

test('页面目录与两级文字大纲相互切换并记住视图',async({page})=>{
 await page.goto('/#/focus/4')
 await page.getByTitle('页面目录').click()
 await expect(page.locator('.toc-pages')).toBeVisible()
 await expect(page.locator('.toc-outline')).toHaveCount(0)
 await outlineTab(page).click()
 await expect(page.locator('.toc-outline')).toBeVisible()
 await expect(page.locator('.toc-pages')).toHaveCount(0)
 const current=page.locator('.toc-outline .outline-item.current .outline-link')
 await expect(current.locator('.outline-label')).toHaveText('物理层的四大接口特性')
 await expect(current.locator('.outline-page-no')).toHaveText('4')
 await expect(page.locator('.toc-outline .outline-points, .toc-outline .outline-point')).toHaveCount(0)
 const [partX,itemX]=await Promise.all([
  page.locator('.toc-outline .outline-part-link').first().evaluate(el=>el.getBoundingClientRect().x),
  page.locator('.toc-outline .outline-item .outline-link').first().evaluate(el=>el.getBoundingClientRect().x)
 ])
 expect(itemX).toBeGreaterThan(partX)
 await page.reload()
 await page.getByTitle('页面目录').click()
 await expect(page.locator('.toc-outline')).toBeVisible()
 await pagesTab(page).click()
 await expect(page.locator('.toc-pages')).toBeVisible()
 await expect(page.locator('.toc-pages button.current')).toContainText('物理层的四大接口特性')
})

test('文字大纲按知识点合并页，定位当前组，可折叠、全部收起并跳转',async({page})=>{
 await page.goto('/#/datalink/50')
 await page.getByTitle('页面目录').click()
 await outlineTab(page).click()
 const nav=page.locator('.toc-outline')
 const current=nav.locator('.outline-item.current .outline-link')
 await expect(current.locator('.outline-label')).toHaveText('GBN 协议')
 await expect(current.locator('.outline-page-no')).toHaveText('50–53')
 await expect(current).toHaveAttribute('data-page','50')
 await expect(current).toHaveAttribute('data-end','53')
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
 await nav.locator('.outline-all').click()
 await expect(nav.locator('.outline-all')).toHaveText('展开全部')
 await expect(nav.locator('.outline-pages').first()).toBeHidden()
 await nav.locator('.outline-all').click()
 await expect(nav.locator('.outline-all')).toHaveText('收起全部')
 await expect(current).toBeVisible()
 await nav.locator('.outline-link[data-page="54"]').click()
 await expect(page.getByLabel('页码')).toHaveValue('54')
 await expect(page.locator('.toc')).toHaveCount(0)
 await page.getByTitle('页面目录').click()
 await expect(nav.locator('.outline-item.current .outline-link .outline-label')).toHaveText('SR 协议')
 await expect(nav.locator('.outline-item.current .outline-link .outline-page-no')).toHaveText('54–57')
 await nav.locator('.outline-part.chapter .outline-part-link[data-page="4"]').click()
 await expect(page.getByLabel('页码')).toHaveValue('4')
 await page.getByTitle('页面目录').click()
 await expect(nav.locator('.outline-part.chapter .outline-part-link.current')).toContainText('功能与组帧')
 await page.getByTitle('固定目录').click()
 await nav.locator('.outline-link[data-page="11"]').click()
 await expect(page.getByLabel('页码')).toHaveValue('11')
 await expect(nav).toBeVisible()
 await expect(nav.locator('.outline-item.current .outline-link .outline-label')).toHaveText('组帧方法')
 await expect(nav.locator('.outline-item.current .outline-link .outline-page-no')).toHaveText('11–15')
 await page.getByLabel('页码').fill('13')
 await page.getByLabel('页码').press('Enter')
 await expect(page.getByLabel('页码')).toHaveValue('13')
 await expect(nav.locator('.outline-item.current .outline-link .outline-label')).toHaveText('组帧方法')
 await nav.locator('.outline-all').click()
 await expect(nav.locator('.outline-all')).toHaveText('展开全部')
 await page.getByLabel('页码').fill('50')
 await page.getByLabel('页码').press('Enter')
 await expect(nav.locator('.outline-item.current .outline-link')).toBeVisible()
 await expect(nav.locator('.outline-item.current .outline-link .outline-label')).toHaveText('GBN 协议')
})

test('每份文稿的大纲用合并条目覆盖全部页面且不再展开页内要点',async({page})=>{
 for(const id of readdirSync('content')){
  const d=JSON.parse(readFileSync('content/'+id+'/deck.json','utf8'))
  const dividers=d.pages.filter(p=>p.type==='divider').length
  await page.goto('/#/'+id+'/1')
  await page.getByTitle('页面目录').click()
  if(await page.locator('.toc-pages').count())await outlineTab(page).click()
  await expect(page.locator('.toc-outline')).toBeVisible()
  const info=await page.evaluate(()=>{
   const nav=document.querySelector('.toc-outline')
   const parts=[...nav.querySelectorAll('.outline-part')].map(part=>({
    chapter:part.classList.contains('chapter'),
    head:Number(part.querySelector('.outline-part-link').dataset.page),
    headLabel:part.querySelector('.outline-part-link .outline-label').textContent.trim(),
    items:[...part.querySelectorAll('.outline-item')].map(li=>{
     const a=li.querySelector('.outline-link')
     return {
      n:Number(a.dataset.page),end:Number(a.dataset.end),
      label:a.querySelector('.outline-label').textContent.trim(),
      no:a.querySelector('.outline-page-no').textContent.trim(),title:a.title
     }
    })
   }))
   return {
    chapters:parts.filter(p=>p.chapter).length,parts,items:parts.flatMap(p=>p.items),
    points:nav.querySelectorAll('.outline-points,.outline-point,.outline-item .outline-twist').length,
    bad:/\\\(|\\\)|==|\[\[|\(\(|\*\*/.test(nav.innerText)
   }
  })
  expect(info.chapters,id).toBe(dividers)
  expect(info.points,id).toBe(0)
  expect(info.bad,id).toBe(false)
  const seen=new Array(d.pages.length+1).fill(0)
  for(const part of info.parts){
   expect(part.headLabel,id).not.toBe('')
   if(part.chapter)seen[part.head]++
   expect(part.items.length,id).toBeGreaterThan(0)
   for(const it of part.items){
    expect(it.n,id).toBeGreaterThanOrEqual(1)
    expect(it.end,id).toBeGreaterThanOrEqual(it.n)
    expect(it.end,id).toBeLessThanOrEqual(d.pages.length)
    expect(it.label,id).not.toBe('')
    expect(it.no,id).toBe(it.n===it.end?String(it.n):it.n+'–'+it.end)
    const lines=it.title.split('\n')
    expect(lines.length,id).toBe(it.end-it.n+1)
    lines.forEach((line,k)=>{
     const n=it.n+k
     expect(line,id).toBe(n+'　'+d.pages[n-1].title)
     seen[n]++
    })
   }
  }
  for(let n=1;n<=d.pages.length;n++)expect(seen[n],id+' page '+n).toBe(1)
  expect(info.items.length,id).toBeLessThan(d.pages.length-dividers)
  expect(info.items.some(it=>it.end>it.n),id).toBe(true)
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
 await expect(nav.locator('.outline-item.current .outline-link .outline-label')).toHaveText('码元')
 await page.getByTitle('固定目录').click()
 await expect(outlineTab(page)).toBeVisible()
 await expect(pagesTab(page)).toBeVisible()
 expect(await page.locator('.toc').evaluate(el=>el.scrollWidth<=el.clientWidth)).toBe(true)
 await nav.locator('.outline-link[data-page="4"]').click()
 await expect(page.getByLabel('页码')).toHaveValue('4')
 await expect(nav).toBeVisible()
 await expect(nav.locator('.outline-item.current .outline-link .outline-label')).toHaveText('物理层的四大接口特性')
})
