// 全站共用的莫兰迪色板。脚本校验与幻灯片渲染都从这里取色，禁止在页面内私写色值。
export const TONES = {
  sage: { label: '松绿', accent: '#5c7f70', deep: '#3d594d', soft: '#e1ebe5', tint: '#f1f6f2' },
  blue: { label: '雾蓝', accent: '#617b94', deep: '#40566b', soft: '#e2e9f0', tint: '#f0f4f8' },
  clay: { label: '陶土', accent: '#a5745f', deep: '#784f3e', soft: '#f2e4dd', tint: '#f9f1ed' },
  mauve: { label: '藕紫', accent: '#7f6e91', deep: '#574867', soft: '#eae3f0', tint: '#f5f1f8' },
  ochre: { label: '芥黄', accent: '#a5884f', deep: '#755f37', soft: '#f1e9d9', tint: '#f9f4e9' },
  rose: { label: '豆沙', accent: '#a8616b', deep: '#77414a', soft: '#f3e1e3', tint: '#faf0f0' },
  teal: { label: '黛青', accent: '#4d7579', deep: '#335254', soft: '#deebec', tint: '#eef5f5' },
  olive: { label: '橄榄', accent: '#6f7b4d', deep: '#4c5632', soft: '#e8ebdd', tint: '#f3f5eb' },
}

// 界面与文稿清单保留松绿主色，幻灯片每页用 tone 切换主色。
export const SITE_ACCENT = '#416c5c'

export function toneStyle(tone = 'sage') {
  const t = TONES[tone] || TONES.sage
  return {
    '--accent': t.accent,
    '--accent-deep': t.deep,
    '--accent-soft': t.soft,
    '--accent-tint': t.tint,
  }
}