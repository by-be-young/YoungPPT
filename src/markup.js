export const ink=html=>html.replace(/>([^<]+)</g,(match,text)=>'>'+text
  .replace(/==((?:(?!==).)+?)==/g,'<span class="ink-hl">$1</span>')
  .replace(/__((?:(?!__).)+?)__/g,'<span class="ink-ul">$1</span>')
  .replace(/\(\(((?:(?!\)\)).)+?)\)\)/g,'<span class="ink-ring">$1</span>')
  .replace(/\[\[((?:(?!\]\]).)+?)\]\]/g,'<span class="ink-box">$1</span>')
  .replace(/\*\*((?:(?!\*\*).)+?)\*\*/g,'<span class="ink-dot">$1</span>')
  +'<')
