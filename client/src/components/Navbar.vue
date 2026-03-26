<script setup>
/**useRoute to highlight nav buttons according to nav **/
//import { RouterLink, useRoute, useRouter } from 'vue-router';
import { RouterLink, useRoute} from 'vue-router';
import logo from '@/assets/img/logo-nav-name.png'
import SearchBox from '@/components/SearchBox.vue';
import { useModalStore } from '@/stores/modalStore';
import { useAuthStore } from '@/stores/auth';
import { storeToRefs } from 'pinia';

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
  <nav class="bg-white-700 border-b border-red-500">
      <div class="mx-auto max-w-7xl px-2 sm:px-6 lg:px-8">
        <div class="flex h-20 items-center justify-between">
          <div
            class="flex flex-1 items-center justify-center md:items-stretch md:justify-start"
          >
            <!-- Logo -->
            <RouterLink class="flex flex-shrink-0 items-center mr-20" to="/">
              <img class="h-10 w-auto" :src="logo" alt="Flames" />
            </RouterLink>
     <!--max-w-md-->       
  <!---<div class="w-full max-w-lg ml-auto" >--> <!-- Container for the search bar, limits its max width --> 
    <SearchBox/>
    
            <div class="md:ml-auto">
              <div class="flex space-x-2">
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
                    'px-3',
                     'py-2']"
                  >Add Car</RouterLink
                >
                
              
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
</template>
<style>
</style>