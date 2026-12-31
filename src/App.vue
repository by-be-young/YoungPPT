<script setup>
import {ref,computed,onMounted,onUnmounted,watch} from 'vue'
import {Clock3,Star,Search,Settings,BookOpen,PanelLeft,ChevronLeft,ChevronRight,ChevronDown,Play,Layers,LayoutGrid,List,X,Sparkles,ArrowUpRight,SlidersHorizontal,SearchX,LibraryBig} from '@lucide/vue'
import {decks,favorites,recent,animationMode,layout,mode,pinned,saved} from './data'
import Slide from './Slide.vue'
import Reader from './Reader.vue'
import {TONES} from './palette.js'
const url=ref(location.hash)
const activeDeck=computed(()=>decks.find(d=>d.id===url.value.split('/')[1]))
const update=()=>url.value=location.hash
window.addEventListener('hashchange',update)
watch(activeDeck,d=>document.title=(d?.title||'文稿库')+' · YoungPPT',{immediate:true})

const nav=[['文稿库',LibraryBig],['最近浏览',Clock3],['我的收藏',Star]]
const palette=Object.values(TONES).map(t=>t.accent)
const categories=[...new Set(decks.map(d=>d.category))]
const featured=decks.filter(d=>d.featured).sort((a,b)=>a.featured-b.featured)
const pick=ref(0)
const hero=computed(()=>featured[pick.value])
const tab=ref('文稿库'),query=ref(''),sort=ref('最近更新'),tag=ref(''),popup=ref(''),search=ref()
const dialog=ref(),modal=ref('')
const collapsed=saved('collapse',false),drawer=ref(false)
const tags=[...new Set(decks.flatMap(d=>d.tags))]
const home=computed(()=>tab.value==='文稿库'&&!query.value.trim()&&!tag.value)
const items=computed(()=>{
  let list=decks.filter(d=>(tab.value==='文稿库'||tab.value===d.category||
    (tab.value==='最近浏览'&&recent.value[d.id])||(tab.value==='我的收藏'&&favorites.value.includes(d.id)))&&
    (!tag.value||d.tags.includes(tag.value))&&query.value.trim().toLowerCase().split(/\s+/).every(k=>d.search.includes(k)))
  if(sort.value==='名称排序')list.sort((a,b)=>a.title.localeCompare(b.title,'zh'))
  if(sort.value==='页数最多')list.sort((a,b)=>b.pages.length-a.pages.length)
  if(sort.value==='最近浏览')list.sort((a,b)=>(recent.value[b.id]?.time||0)-(recent.value[a.id]?.time||0))
  return list
})
function choose(t){
  tab.value=t
  tag.value=query.value=popup.value=''
  sort.value=t==='最近浏览'?t:'最近更新'
  drawer.value=false
  window.scrollTo(0,0)
}
function star(id){
  favorites.value=favorites.value.includes(id)?favorites.value.filter(i=>i!==id):[id,...favorites.value]
}
function show(type){
  modal.value=type
  dialog.value.showModal()
  drawer.value=false
}
function toggleMenu(){
  if(matchMedia('(max-width: 880px)').matches)drawer.value=!drawer.value
  else collapsed.value=!collapsed.value
}
function keys(e){
  if(activeDeck.value||dialog.value?.open)return
  if(e.key==='Escape'){popup.value='';drawer.value=false;search.value?.blur()}
  if(e.key==='/'&&document.activeElement!==search.value&&!e.ctrlKey&&!e.metaKey){e.preventDefault();search.value?.focus()}
}
function openDeck(d,first=false){
  location.hash='/'+d.id+'/'+(first?1:recent.value[d.id]?.page||1)
}
onMounted(()=>window.addEventListener('keydown',keys))
onUnmounted(()=>window.removeEventListener('keydown',keys))
</script>
<template>
<Reader v-if="activeDeck" :key="activeDeck.id" :deck="activeDeck" :url="url"/>
<div v-show="!activeDeck" class="library" :class="{collapsed,drawer}" @click="popup=''">
  <div class="veil" v-if="drawer" @click="drawer=false"></div>
  <aside class="sidebar">
    <button class="logo" @click="choose('文稿库')"><img src="/brand.svg" width="37" alt="">YoungPPT</button>
    <nav>
      <button v-for="[name,Icon] in nav" :key="name" :class="{active:tab===name}" @click="choose(name)">
        <component :is="Icon"/>{{name}}
      </button>
    </nav>
    <div class="line"></div>
    <div class="caption">文稿分类</div>
    <nav>
      <button v-for="(name,i) in categories" :key="name" :class="{active:tab===name}" @click="choose(name)">
        <i class="dot" :style="{background:palette[i%6]}"></i>{{name}}<span>{{decks.filter(d=>d.category===name).length}}</span>
      </button>
    </nav>
    <div class="aside-bottom">
      <button @click="show('创作指南')"><BookOpen/>创作指南<ArrowUpRight class="end-icon"/></button>
      <button @click="show('偏好设置')"><Settings/>偏好设置</button>
    </div>
  </aside>
  <main class="shelf">
    <header class="top">
      <button title="切换侧边栏" class="icon menu" @click="toggleMenu"><PanelLeft/></button>
      <h1>{{tab}}</h1>
      <div class="search"><Search/><input type="search" ref="search" placeholder="搜索文稿、标签或内容" v-model="query" aria-label="搜索文稿"><kbd v-if="!query">/</kbd></div>
    </header>
    <section v-if="home&&hero" class="hero" :class="{dark:hero.dark}" :style="{backgroundImage:'url('+hero.image+')'}">
      <div class="hero-text">
        <div class="featured"><Sparkles/>精选文稿</div>
        <h2>{{hero.title}}</h2>
        <p>{{hero.description}}</p>
        <button class="primary" @click="openDeck(hero,true)"><Play fill="currentColor"/>开始演示</button>
      </div>
      <div class="switch" v-if="featured.length>1">
        <button title="上一份精选" @click="pick=(pick+featured.length-1)%featured.length"><ChevronLeft/></button>
        <button title="下一份精选" @click="pick=(pick+1)%featured.length"><ChevronRight/></button>
      </div>
      <div class="dots" v-if="featured.length>1"><button v-for="(d,i) in featured" :key="d.id" :title="d.title" :class="{selected:i===pick}" @click="pick=i"></button></div>
    </section>
    <div class="toolbar">
      <h2>{{query.trim()?'搜索结果':tab==='文稿库'?'全部文稿':tab}}</h2><span class="count">{{items.length}}</span>
      <div class="grow"></div>
      <div class="relative">
        <button class="sort" title="排序" @click.stop="popup=popup==='sort'?'':'sort'">{{sort}}<ChevronDown/></button>
        <div class="dropdown" v-if="popup==='sort'">
          <button v-for="s in ['最近更新','名称排序','页数最多','最近浏览']" :class="{active:s===sort}" @click="sort=s">{{s}}</button>
        </div>
      </div>
      <div class="relative">
        <button class="filter" title="筛选" :class="{active:tag}" @click.stop="popup=popup==='tag'?'':'tag'"><SlidersHorizontal/><span>筛选</span></button>
        <div class="dropdown tags" v-if="popup==='tag'">
          <button v-for="t in ['',...tags]" :class="{active:t===tag}" @click="tag=t">{{t||'全部标签'}}</button>
        </div>
      </div>
      <div class="views">
        <button class="icon" title="网格视图" :class="{active:layout==='grid'}" @click="layout='grid'"><LayoutGrid/></button>
        <button class="icon" title="列表视图" :class="{active:layout==='list'}" @click="layout='list'"><List/></button>
      </div>
    </div>
    <button class="chip" v-if="tag" @click="tag=''">{{tag}}<X/></button>
    <div class="catalog" :class="layout">
      <article class="card" v-for="d in items" :key="d.id">
        <button class="open" :aria-label="'打开'+d.title" @click="openDeck(d)">
          <div class="thumb">
            <Slide :page="d.pages[0]" :accent="d.accent"/>
            <span class="badge"><Layers/>{{d.pages.length}} 页</span>
          </div>
          <div class="meta">
            <h3>{{d.title}}</h3>
            <div class="sub"><i class="dot" :style="{background:palette[categories.indexOf(d.category)%6]}"></i>{{d.category}}<span>·</span>{{d.date.replaceAll('-','.')}}<span v-if="recent[d.id]">· 第 {{recent[d.id].page}} 页</span></div>
          </div>
        </button>
        <button class="star icon" :class="{lit:favorites.includes(d.id)}" :title="favorites.includes(d.id)?'取消收藏':'收藏'" @click="star(d.id)"><Star :fill="favorites.includes(d.id)?'currentColor':'none'"/></button>
      </article>
    </div>
    <div v-if="!items.length" class="empty"><SearchX/><h3>{{tag||query?'没有匹配的文稿':tab==='我的收藏'?'点击星标收藏喜欢的文稿':'浏览过的文稿会出现在这里'}}</h3><button class="primary" @click="choose('文稿库')">查看全部文稿</button></div>
  </main>
  <dialog ref="dialog" @click.self="dialog.close()">
    <div class="sheet"><header><h2>{{modal}}</h2><button class="icon" title="关闭" @click="dialog.close()"><X/></button></header>
    <template v-if="modal==='偏好设置'">
      <label>打开文稿时<select v-model="mode"><option value="single">单页演示</option><option value="scroll">连续阅读</option></select></label>
      <label>单页演示动画<select v-model="animationMode"><option value="click">点击分步</option><option value="auto">自动播放</option><option value="off">关闭动画</option></select></label>
      <label>固定页面目录<input type="checkbox" v-model="pinned"></label>
      <p>偏好、阅读进度和收藏保存在当前浏览器。</p>
    </template>
    <template v-else>
      <h3>添加 HTML 文稿</h3><p>运行 npm run new -- study 学习计划 时间管理 创建目录。在 deck.json 中填写标题、分类与标签，按演示顺序列出页面。</p>
      <h3>一页一个 HTML 文件</h3><p>画布为 1280 × 720。运行 npm run page -- study example demo 时间分配 新增例题。只替换模板字段，保留统一排版。运行 npm run check 后预览。</p>
      <h3>交给 AI Agent</h3><p>请 Agent 先阅读 AGENTS.md 和创作规范，再提供主题、受众、时长与素材。推送至 main 会公开发布。</p>
      <h3>十八类母版 · 四十一种结构</h3>
      <div class="examples">
        <span v-for="label in ['封面','情境导入','术语注解','概念卡片','章节导览','思维导图','行动步骤','三步流程','核心公式','对比表格','三列对比','例题精讲','随堂练习','图解','图表','问题探究','回忆核对','课后练习']" :key="label">{{label}}</span>
      </div>
      <p>卡片、导图、流程、公式、对比表、图解与图表均有点数变体，示例文稿《文稿模板》逐页演示全部结构及差分处理。每页用 deck.json 的 tone 选择莫兰迪主色，公式使用 KaTeX 的 \\(...\\) 与 \\[...\\] 书写。</p>
      <p>先从结课任务倒推先修知识，再选版式。在《文稿模板》第 31 页看图文交替，第 39–42 页看探究和复习。用 deck.json 的 teaching 分组并调整读题时间。</p>
      <a href="https://github.com/by-be-young/YoungPPT/blob/main/AGENTS.md" target="_blank" rel="noopener">Agent 指南 ↗</a>　
      <a href="https://github.com/by-be-young/YoungPPT/blob/main/docs/authoring.md" target="_blank" rel="noopener">查看完整规范 ↗</a>
    </template></div>
  </dialog>
</div>
</template>
