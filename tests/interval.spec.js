import {test,expect} from '@playwright/test'
import {animation,choose} from './menu.js'

const speed='自动播放速度'
const levels=[['很慢',0.5],['慢',0.75],['中',1],['快',1.5],['很快',2]]
async function openReader(page,path){
 await page.clock.install({time:new Date('2026-01-01T00:00:00Z')})
 await page.clock.pauseAt(new Date('2026-01-01T00:01:00Z'))
 await page.goto(path)
 const trigger=page.getByRole('combobox',{name:speed})
 const progress=page.locator('.progress')
 await expect(trigger).toBeVisible()
 return {trigger,progress}
}

for(const [name,rate] of levels){
 test(name+'档等比例缩放读题和讲解时间，设置时暂停，末步不翻页',async({page})=>{
  const {trigger,progress}=await openReader(page,'/#/review/131')
  await page.clock.fastForward(10000)
  await expect(progress).toContainText('1 / 4 步')
  await trigger.click()
  await expect(page.getByRole('option')).toHaveCount(5)
  await page.clock.fastForward(15000)
  await expect(progress).toContainText('1 / 4 步')
  await page.getByRole('option',{name:name+' '+rate+'×',exact:true}).click()
  await expect(trigger).toHaveText(name)
  for(const [i,ms] of [12000,6000,6000].entries()){
   await page.clock.fastForward(ms/rate-50)
   await expect(progress).toContainText((i+1)+' / 4 步')
   await page.clock.fastForward(100)
   await expect(progress).toContainText((i+2)+' / 4 步')
  }
  await page.clock.fastForward(60000)
  await expect(page.getByLabel('页码')).toHaveValue('131')
 })
}

test('偏好设置和演示共享档位，刷新后按比例推进 SVG，关闭动画或连续阅读隐藏速度',async({page})=>{
 const {trigger,progress}=await openReader(page,'/#/focus/13')
 await choose(page,speed,'很慢 0.5×')
 await page.reload()
 await expect(trigger).toHaveText('很慢')
 await page.goto('/#/review/106')
 await expect(progress).toContainText('1 / 16 步')
 await page.clock.fastForward(2550)
 await expect(progress).toContainText('2 / 16 步')
 await page.clock.fastForward(2400)
 await expect(progress).toContainText('2 / 16 步')
 await page.clock.fastForward(150)
 await expect(progress).toContainText('3 / 16 步')
 await expect(page.locator('.stage .svg-part:not(.svg-pending)')).toHaveCount(6)
 for(const mode of ['click','off']){
   await animation(page,mode)
   await expect(trigger).toBeHidden()
 }
 await animation(page,'auto')
 await expect(trigger).toHaveText('很慢')
 await page.getByTitle('切换连续阅读').click()
 await expect(trigger).toBeHidden()
 await page.getByTitle('返回文稿库').click()
 await page.getByRole('button',{name:'偏好设置'}).click()
 await expect(trigger).toHaveText('很慢')
 await choose(page,speed,'中 1×')
 await page.goto('/#/review/131')
 await page.reload()
 await page.getByTitle('切换单页演示').click()
 await expect(trigger).toHaveText('中')
})

test('横屏键盘调速与取消，旧版秒数和非法档位恢复原速',async({page})=>{
 await page.setViewportSize({width:667,height:320})
 await page.addInitScript(()=>{
   localStorage.setItem('young:stepSeconds','2.75')
   localStorage.setItem('young:playbackRate','0')
 })
 const {trigger}=await openReader(page,'/#/review/9')
 await expect(trigger).toHaveText('中')
 await trigger.click()
 const list=page.getByRole('listbox',{name:speed})
 await expect(list).toBeVisible()
 const rect=await list.boundingBox()
 expect(rect.x+rect.width).toBeLessThanOrEqual(667)
 expect(rect.y+rect.height).toBeLessThanOrEqual(320)
 await page.keyboard.press('ArrowDown')
 await page.keyboard.press('Escape')
 await expect(list).toBeHidden()
 await expect(trigger).toHaveText('中')
 await trigger.click()
 await expect(list).toBeVisible()
 await page.keyboard.press('End')
 await page.keyboard.press('Enter')
 await expect(trigger).toHaveText('很快')
 await expect(page.getByLabel('页码')).toHaveValue('9')
})

test('调速保留上一步的暂停状态，继续后按新档位推进',async({page})=>{
 const {progress}=await openReader(page,'/#/review/131')
 await page.clock.fastForward(12500)
 await page.locator('.stage .slide').click({button:'right'})
 await page.getByRole('menuitem',{name:'上一步'}).click()
 await choose(page,speed,'很快 2×')
 await page.clock.fastForward(8000)
 await expect(progress).toContainText('1 / 4 步')
 await progress.click()
 await expect(progress).toContainText('2 / 4 步')
 await page.clock.fastForward(3100)
 await expect(progress).toContainText('3 / 4 步')
})
