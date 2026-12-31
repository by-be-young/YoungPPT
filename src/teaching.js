// 页面分组遵守原始母版编号。图容器和图内逻辑步分别占用时间线位置。
export function timeline(page,svgCount=0){
  const plan=page.teaching||{}
  const beats=plan.beats??Array.from({length:page.steps},(_,i)=>({show:[i+1]}))
  const text=new Map(),svg=[],delays=[]
  let art
  const append=(ms=1250)=>delays.push(ms)
  const after=plan.svg?.after
  for(const {show,ms} of beats){
    const pos=append(ms??(page.type==='recall'&&show.includes(1)?8000:1250))
    for(const group of show)text.set(group,pos)
    if(!page.hasArt&&svgCount){
      for(let i=0;i<svgCount;i++){
        if(show.includes(after?.[i]??page.figureStep))svg[i]=append()
      }
    }
  }
  if(page.hasArt){
    art=append()
    for(let i=0;i<svgCount;i++)svg[i]=append()
  }
  return {text,art,svg,delays,total:delays.length}
}
