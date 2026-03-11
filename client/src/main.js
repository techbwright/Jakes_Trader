import './assets/main.css'
import 'primeicons/primeicons.css'
import { createPinia } from 'pinia';
import router from './router'
import { createApp } from 'vue'
import App from './App.vue'
import Toast from 'vue-toastification'
import 'vue-toastification/dist/index.css';

const pinia = createPinia();
//This is without importing router
//createApp(App).mount('#app')
//Now we need it like this
const app = createApp(App);
app.use(pinia); //Must come before router or it won't work in router guards
app.use(router);
app.use(Toast, {timeout: 1500});

app.mount('#app')

