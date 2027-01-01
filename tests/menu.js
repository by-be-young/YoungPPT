export async function choose(page,name,option){
 await page.getByRole('combobox',{name,exact:true}).click()
 await page.getByRole('option',{name:option,exact:true}).click()
}
export const animation=(page,mode)=>choose(page,'动画模式',{click:'点击分步',auto:'自动播放',off:'关闭动画'}[mode])
