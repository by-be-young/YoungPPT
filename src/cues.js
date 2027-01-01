// 在所有阅读模式下保留同样的短语断行，切步时不改变正文和笔迹位置。
export function prepareCues(canvas,cues){
  if(!cues)return
  const words=new Set(cues.flatMap(c=>[c.from,c.target]).filter(Boolean))
  for(const el of canvas.querySelectorAll('span[class^="ink-"]')){
    el.classList.toggle('cue-anchor',words.has(el.textContent))
  }
}

// 使用排版坐标，避免把缩放和入场位移算进圆点路径。
function point(el,canvas){
  let x=el.offsetWidth/2,y=el.offsetHeight+5
  for(let n=el;n&&n!==canvas;n=n.offsetParent){
    x+=n.offsetLeft+n.clientLeft
    y+=n.offsetTop+n.clientTop
  }
  return {x,y}
}

export function showCue(canvas,cue){
  const old=canvas.querySelector('.cue')
  if(!old&&!cue||old?.dataset.at===String(cue?.at))return
  old?.remove()
  canvas.querySelector('[data-cue]')?.removeAttribute('data-cue')
  if(!cue)return
  const layer=document.createElement('div')
  layer.className='cue'
  layer.dataset.at=cue.at
  if(cue.text){
    const label=document.createElement('span')
    label.className='cue-note'
    label.textContent=cue.text
    layer.append(label)
  }
  const marks=[...canvas.querySelectorAll('.cue-anchor')]
  const find=word=>marks.find(el=>el.textContent===word)
  const target=find(cue.target)
  const from=find(cue.from)
  if(target&&from&&cue.kind==='move'){
    const start=point(from,canvas),end=point(target,canvas)
    const dot=document.createElement('span')
    dot.className='cue-dot'
    for(const [name,value] of Object.entries({x:end.x,y:end.y,dx:start.x-end.x,dy:start.y-end.y})){
      dot.style.setProperty('--'+name,value+'px')
    }
    layer.append(dot)
  }else if(target)target.dataset.cue=cue.kind
  canvas.append(layer)
}
