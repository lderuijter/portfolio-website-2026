import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import { initTheme } from './composables/useTheme'

import '@fontsource/lobster-two/400.css'
import '@fontsource/lobster-two/700.css'
import '@fortawesome/fontawesome-free/css/all.min.css'

initTheme()

createApp(App).use(router).mount('#app')
