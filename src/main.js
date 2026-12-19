import { createApp } from 'vue'
import App from './App.vue'
import directives from './directives'
import '@fortawesome/fontawesome-free/css/fontawesome.min.css'
import '@fortawesome/fontawesome-free/css/solid.min.css'
import './style.css'

createApp(App).use(directives).mount('#app')