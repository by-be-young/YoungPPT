import {createApp} from 'vue'
import App from './App.vue'
import 'katex/dist/katex.min.css'
import './style.css'
import './slides.css'
import {isolatePen} from './ink'
isolatePen()
createApp(App).mount('#app')
if(import.meta.env.PROD&&'serviceWorker' in navigator){
  window.addEventListener('load',()=>{
    navigator.serviceWorker.register(new URL('./sw.js',document.baseURI)).catch(()=>{})
  })
}
