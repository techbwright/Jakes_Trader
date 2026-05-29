<script setup>

/**useRoute to highlight nav buttons according to nav **/
//import { RouterLink, useRoute, useRouter } from 'vue-router';
import { RouterLink, useRoute} from 'vue-router';
import logo from '@/assets/img/logo-nav-name.png'
import SearchBox from '@/components/SearchBox.vue';
import { useModalStore } from '@/stores/modalStore';
import { useAuthStore } from '@/stores/auth';
import { storeToRefs } from 'pinia';

/*** Responsive Stuff ***/
import { ref } from 'vue';
const navOpen = ref(false);
/*** End Responsive ***/


const modalStore = useModalStore();
const authStore = useAuthStore();
const { isAuthenticated } = storeToRefs(authStore);
//import {reactive, ref} from 'vue';
//let searchTerm = ref('');
const isActiveLink = (routePath) => {
const route = useRoute();
return route.path === routePath;
}
//const router = useRouter();
/*
const navigateOnEnter = () => {
   router.push({name: 'cars', query: { term: searchTerm.value.toLowerCase()}});
  searchTerm = ' '; //Clear SearchBox
};
*/
</script>
<template>


<div class="m-1 p-1">
<!--Mobile-->
<div class="sm:hidden">
  <!--Toggle-->
  <button @click="navOpen = !navOpen">
<div v-if="!navOpen">  
<i class="pi pi-bars text-red-500 hover:text-red-700"></i>
</div>
<div v-if="navOpen">
<i class="pi pi-times text-red-500 hover:text-red-700"></i>
</div>
  </button>
  
<nav :class="navOpen ? '' : 'hidden'">
  <ul class="text-center">
      <div>
  <SearchBox @toggle-nav="navOpen = !navOpen"/>
</div>
  
  <div class="border border-red-500 p-1 mt-4">
  <RouterLink @click="navOpen = !navOpen"
                 to="/"
                  class="bg-white text-red-500 border-red-700"
                  >Home</RouterLink
                >
                </div>
                <div class="border border-red-500 border-t-0 p-1">
  <RouterLink @click="navOpen = !navOpen"
                 to="/cars"
                  class="bg-white text-red-500 border-red-700"
                  >Cars</RouterLink
                >
                </div>
                <div class="border border-red-500 border-t-0 p-1">
  <RouterLink @click="navOpen = !navOpen"
                 to="/login"
                  class="bg-white text-red-500 border-red-700"
                  >Login</RouterLink
                >
                </div>
                <div class="border border-red-500 border-t-0 p-1">
  <RouterLink @click="navOpen = !navOpen"
                 to="/createUser"
                  class="bg-white text-red-500 border-red-700"
                  >Create Account</RouterLink
                >
                </div>
                
                </ul>
</nav>
</div>



<!--Desktop-->
<div class="flex sm:block">
  <nav class="bg-white-700 border-b border-red-500">
      <div class="mx-auto max-w-7xl px-8 ">
        <div class="flex p-4 items-center justify-between">
          <div
            class="flex flex-1 justify-center md:items-stretch md:justify-start"
          >
            <!-- Logo -->
            <RouterLink class="flex shrink-0 items-center mr-20" to="/">
              <img class="h-10 w-auto" :src="logo" alt="Flames" />
            </RouterLink>
     <!--max-w-md-->       
  <!---<div class="w-full max-w-lg ml-auto" >--> <!-- Container for the search bar, limits its max width --> 
    <SearchBox/>
    
            <div class="ml-1 ">
              <div class="flex space-x-1">
                <RouterLink
                  to="/"
                  :class="[
                    isActiveLink('/') 
                    ? 'bg-red-500 text-white'
                    : 'hover:bg-red-700 hover:text-white',
                    'text-red-700',
                    'rounded-md',
                    'px-2',
                     'py-2']"
                  >Home</RouterLink
                >
                <RouterLink
                :to="{name: 'cars' }"
                  :class="[
                    isActiveLink('/cars') 
                    ? 'bg-red-500 text-white'
                    : 'hover:bg-red-700 hover:text-white',
                    'text-red-700',
                    'rounded-md',
                    'px-3',
                     'py-2']"
                  >Cars</RouterLink
                >
                
                <RouterLink v-if="isAuthenticated"
                  to="/cars/add"
                  :class="[
                    isActiveLink('/cars/add') 
                    ? 'bg-red-500 text-white'
                    : 'hover:bg-red-700 hover:text-white',
                    'text-red-700',
                    'rounded-md',
                    'px-1',
                     'py-2', 'text-nowrap']" 
                  >Add Car</RouterLink>
                
              
<i @click="modalStore.openModal('userOptions')" class="pi pi-user text-red-700 hover:text-red-500 py-2 px-2" ></i>
<RouterLink v-if="isAuthenticated" to="/cart">
                <i class="pi pi-shopping-cart text-red-700 hover:text-red-500 py-2 px-1" ></i>
                </RouterLink>
              </div>
            </div>
          </div>
        </div>
      </div>
    </nav>  
    </div>
   </div> 
</template>
<style>
</style>