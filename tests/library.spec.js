import {test,expect} from '@playwright/test'
import {readdirSync,readFileSync} from 'node:fs'
const decks=readdirSync('content').map(id=>JSON.parse(readFileSync('content/'+id+'/deck.json')))
test('文稿库与组合筛选', async({page})=>{
 await page.goto('/')
 const cards=page.locator('.card')
 await expect(cards).toHaveCount(decks.length)
 await page.waitForLoadState('networkidle')
 await page.screenshot({path:'.local/home.png'})
 await page.locator('nav button').filter({hasText:'学习方法'}).click()
 await expect(cards).toHaveCount(decks.filter(d=>d.category==='学习方法').length)
 await page.getByRole('searchbox').fill('手电筒')
 await expect(page.getByLabel('打开费曼学习法',{exact:true}).first()).toBeVisible()
 await page.getByTitle('筛选').click()
 await page.getByText('课堂',{exact:true}).click()
 await expect(page.getByLabel('打开费曼学习法',{exact:true})).toHaveCount(0)
 await page.getByRole('searchbox').fill('nonexistent-81c036')
 await page.getByText('查看全部文稿').click()
 await page.getByTitle('收藏',{exact:true}).first().click()
 await page.getByTitle('列表视图').click()
 await page.reload()
 await page.getByText('我的收藏',{exact:true}).first().click()
 await expect(page.locator('.list article')).toHaveCount(1)
})


