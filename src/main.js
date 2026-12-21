import {createApp} from 'vue'
import App from './App.vue'
import './style.css'
import './slides.css'
import {isolatePen} from './ink'
isolatePen()
createApp(App).mount('#app')
