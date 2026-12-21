import {test,expect} from '@playwright/test'

test('PWA 安装元信息、清单与图标完整',async({page,request})=>{
 await page.goto('/')
 await expect(page.locator('link[rel="manifest"]')).toHaveAttribute('href','./manifest.webmanifest')
 await expect(page.locator('meta[name="theme-color"]')).toHaveAttribute('content','#416c5c')
 await expect(page.locator('link[rel="apple-touch-icon"]')).toHaveAttribute('href','./icons/apple-touch-icon.png')
 await expect(page.locator('meta[name="apple-mobile-web-app-capable"]')).toHaveAttribute('content','yes')
 const res=await request.get('/manifest.webmanifest')
 expect(res.ok()).toBeTruthy()
 const manifest=await res.json()
 expect(manifest).toMatchObject({
   name:'YoungPPT · 学习文稿库',
   short_name:'YoungPPT',
   display:'standalone',
   start_url:'./',
   scope:'./',
   theme_color:'#416c5c',
 })
 expect(manifest.icons.some(i=>i.sizes==='192x192'&&i.purpose==='any')).toBeTruthy()
 expect(manifest.icons.some(i=>i.sizes==='512x512'&&i.purpose==='any')).toBeTruthy()
 expect(manifest.icons.some(i=>i.sizes==='512x512'&&i.purpose==='maskable')).toBeTruthy()
 expect(manifest.shortcuts).toHaveLength(2)
 for(const icon of manifest.icons.filter(i=>i.type==='image/png')){
  const path=icon.src.replace(/^\.\//,'/')
  const response=await request.get(path)
  expect(response.ok(),icon.src).toBeTruthy()
  expect(response.headers()['content-type']).toContain('image/png')
  const [width,height]=await page.evaluate(src=>new Promise((resolve,reject)=>{
   const img=new Image()
   img.onload=()=>resolve([img.naturalWidth,img.naturalHeight])
   img.onerror=reject
   img.src=src
  }),path)
  expect(`${width}x${height}`).toBe(icon.sizes)
 }
})