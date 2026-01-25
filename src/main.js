import { createApp } from 'vue'
import App from './App.vue'
import './assets/main.css'
import router from './router'
import 'virtual:svg-icons-register'
const app = createApp(App)
app.use(router)
app.mount('#app')
