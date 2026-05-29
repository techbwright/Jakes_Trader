import { useAuthStore } from '@/stores/auth';
import { storeToRefs } from 'pinia';
import { createRouter, createWebHistory } from "vue-router";
import HomeView from "@/views/HomeView.vue";
import CarsView from "@/views/CarsView.vue";
import NotFoundView from "@/views/NotFoundView.vue";
import CarView from "@/views/CarView.vue";
import AddCarView from "@/views/AddCarView.vue";
import EditCarView from "@/views/EditCarView.vue";
import  LoginView from "@/views/LoginView.vue";
import CreateUserView from "@/views/CreateUserView.vue";
import CartView from '@/views/CartView.vue';
import { ref } from "vue";

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes:
    [
        {
            path: '/',
name: 'home',
component: HomeView
        },
        {
            path: '/cars',
name: 'cars',
component: CarsView
        },
        {
            path: '/cars/:id',
name: 'car',
component: CarView
        },
        {
            path: '/cars/edit/:id',
name: 'edit-car',
component: EditCarView,
meta: { requiresAuth: true }
        },
        {
            path: '/cars/add',
name: 'add-car',
component: AddCarView,
meta: { requiresAuth: true }
        },
        
        {
            path: '/login',
            name: 'login',
            component: LoginView
        },
        {
            path: '/createUser',
            name: 'createUser',
            component: CreateUserView
        }
        ,
        {
            path: '/cart',
            name: 'cart',
            component: CartView,
            meta: { requiresAuth: true } 
        },
        {
            path: '/:catchAll(.*)',
name: 'not-found',
component: NotFoundView
        }
    ]
});


//User authentication for protected routes
router.beforeEach(async(to, from, next) => {
//Must create auth store here because the guard runs after 'app.use(router)' in main.js    
const authStore = useAuthStore();
const { isAuthenticated } = storeToRefs(authStore);   
if(to.meta.requiresAuth && (!isAuthenticated.value === true)) {
    next('/');
}
else {
    next(); 
}
});
export default router;