import './assets/main.css'
import 'primeicons/primeicons.css'
import { createPinia } from 'pinia';
import router from './router'
import { createApp } from 'vue'
import App from './App.vue'
import Toast from 'vue-toastification'
import 'vue-toastification/dist/index.css';
import { MotionPlugin } from 'motion-v';
import vueCountryRegionSelect from 'vue3-country-region-select'
import { useAuthStore } from './stores/auth';

const pinia = createPinia();
const app = createApp(App);
//Must come before router or it won't work in router guards
app.use(pinia); 

const authStore = useAuthStore(); //Persist User If Logged In
authStore.checkAuth().then(() => {
app.use(router);
app.use(Toast, {timeout: 1500});
app.use(MotionPlugin);
app.use(vueCountryRegionSelect);

app.mount('#app')
});


