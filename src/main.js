import {createApp} from 'vue'
import App from './App.vue'
import 'katex/dist/katex.min.css'
import './style.css'
import './slides.css'
import {isolatePen} from './ink'
isolatePen()
createApp(App).mount('#app')
