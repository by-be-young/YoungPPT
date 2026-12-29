const cache = new Map()
const SKIP = new Set([
  'defs', 'title', 'desc', 'style', 'metadata', 'script', 'lineargradient',
  'radialgradient', 'clippath', 'mask', 'filter', 'pattern', 'marker', 'symbol',
])

export function loadSvg(src) {
  if (!cache.has(src)) {
    cache.set(src, fetch(src).then(res => {
      if (!res.ok) throw new Error('SVG ' + res.status)
      return res.text()
    }).catch(err => {
      cache.delete(src)
      throw err
    }))
  }
  return cache.get(src)
}

export function parseSvg(text) {
  const doc = new DOMParser().parseFromString(text, 'image/svg+xml')
  const root = doc.documentElement
  if (!root || root.nodeName.toLowerCase() !== 'svg' || doc.querySelector('parsererror')) {
    throw new Error('invalid svg')
  }
  const svg = document.importNode(root, true)
  svg.classList.add('svg-flow')
  svg.setAttribute('aria-hidden', 'true')
  svg.setAttribute('focusable', 'false')
  if (svg.hasAttribute('viewBox')) {
    svg.removeAttribute('width')
    svg.removeAttribute('height')
  }
  return svg
}

// 《计网理论总复习》等文稿可按显式规格指定 SVG 的分步讲解顺序：
// spec = { static: [索引...], steps: [[索引...], ...] }，索引对应 SVG 顶层非 defs 元素。
function decorateBySpec(svg, spec) {
  const top = []
  for (const el of [...svg.children]) {
    if (SKIP.has(el.tagName.toLowerCase())) continue
    top.push(el)
  }
  const total = top.length
  if (!total) return

  const seen = new Set()
  for (const i of spec.static || []) {
    if (!Number.isInteger(i) || i < 0 || i >= total || seen.has(i)) continue
    seen.add(i)
    top[i].classList.add('svg-bg')
  }

  const steps = []
  for (const group of spec.steps || []) {
    const els = []
    for (const i of group) {
      if (!Number.isInteger(i) || i < 0 || i >= total || seen.has(i)) continue
      seen.add(i)
      els.push(top[i])
    }
    if (els.length) steps.push(els)
  }
  // 素材更新后若出现未列出的元素，放到最后补出，避免永远不可见。
  const leftover = []
  for (let i = 0; i < total; i++) if (!seen.has(i)) leftover.push(top[i])
  if (leftover.length) steps.push(leftover)
  if (!steps.length) return

  const n = steps.length
  const gap = n >= 12 ? 100 : n >= 8 ? 160 : n >= 5 ? 210 : 240
  let start = 0
  steps.forEach((els, si) => {
    const inner = els.length > 1 ? Math.min(22, 120 / els.length) : 0
    els.forEach((el, j) => {
      el.classList.add('svg-part')
      el.setAttribute('data-svg-step', String(si + 1))
      el.style.setProperty('--svg-delay', String(Math.round(start + j * inner)))
    })
    start += inner * (els.length - 1) + gap
  })
}

// 把 SVG 顶层元素按图解结构分成若干步：页末宽幅按卡片列、详图按纵向层次。
// 运行时给每个元素写入 --svg-delay（毫秒），由 slides.css 的 svg-part-in 依次播放。
export function decorateSvg(svg, spec) {
  if (spec && Array.isArray(spec.steps)) {
    decorateBySpec(svg, spec)
    return
  }
  const vb = (svg.getAttribute('viewBox') || '').trim().split(/[\s,]+/).map(Number)
  let vbX = 0, vbY = 0, W = svg.clientWidth || 800, H = svg.clientHeight || 400
  if (vb.length === 4 && vb[2] > 0 && vb[3] > 0) {
    vbX = vb[0]; vbY = vb[1]; W = vb[2]; H = vb[3]
  }

  const parts = []
  for (const el of [...svg.children]) {
    const tag = el.tagName.toLowerCase()
    if (SKIP.has(tag)) continue
    let box
    try { box = el.getBBox() } catch { continue }
    if (!box || box.width <= 0 || box.height <= 0) continue

    if (tag === 'rect') {
      const rw = parseFloat(el.getAttribute('width')), rh = parseFloat(el.getAttribute('height'))
      const full = (rw >= W * 0.9 && rh >= H * 0.9) || (box.width >= W * 0.9 && box.height >= H * 0.9)
      const rule = box.width >= W * 0.72 && box.height <= H * 0.05
      if (full || rule) {
        el.classList.add('svg-bg')
        continue
      }
    }
    parts.push({
      el, tag, box, index: parts.length,
      cx: box.x + box.width / 2,
      cy: box.y + box.height / 2,
    })
  }
  if (!parts.length) return

  const aspect = W / H
  let groupKey = () => 0

  if (aspect >= 2.4) {
    const anchors = parts.filter(p =>
      p.tag === 'rect' && p.box.width >= W * 0.12 && p.box.height >= H * 0.34)
    if (anchors.length >= 2) {
      anchors.sort((a, b) => a.cx - b.cx)
      groupKey = p => {
        let best = 0, dist = Infinity
        for (let i = 0; i < anchors.length; i++) {
          const d = Math.abs(p.cx - anchors[i].cx)
          if (d < dist) { dist = d; best = i }
        }
        return best
      }
    } else {
      const cols = Math.min(4, Math.max(2, Math.round(aspect)))
      groupKey = p => Math.max(0, Math.min(cols - 1, Math.floor(((p.cx - vbX) / W) * cols)))
    }
  } else {
    const rows = 5
    const rowOf = p => Math.max(0, Math.min(rows - 1, Math.floor(((p.cy - vbY) / H) * rows)))
    const containers = parts.filter(p => p.tag === 'rect' && p.box.width >= W * 0.24 && p.box.height >= H * 0.08)
    const containerGroup = new Map(containers.map(c => [c.index, rowOf(c)]))
    groupKey = p => {
      for (const c of containers) {
        if (c === p) continue
        if (p.cx >= c.box.x && p.cx <= c.box.x + c.box.width &&
            p.cy >= c.box.y && p.cy <= c.box.y + c.box.height) {
          return containerGroup.get(c.index)
        }
      }
      return rowOf(p)
    }
  }

  const groups = new Map()
  for (const p of parts) {
    const k = groupKey(p)
    if (!groups.has(k)) groups.set(k, [])
    groups.get(k).push(p)
  }
  const ordered = [...groups.entries()].sort((a, b) => a[0] - b[0])

  let cursor = 0
  for (const [, items] of ordered) {
    if (cursor > 0) cursor += 240
    const inner = Math.min(32, 280 / Math.max(1, items.length))
    for (const p of items) {
      p.el.classList.add('svg-part')
      p.el.style.setProperty('--svg-delay', String(Math.round(cursor)))
      cursor += inner
    }
  }
}