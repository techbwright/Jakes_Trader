<script setup>
import {ref} from 'vue';
import { useRouter } from 'vue-router';

let searchTerm = ref('');
const router = useRouter();
const navigateOnEnter = () => {
   router.push({name: 'cars', query: { term: searchTerm.value.toLowerCase()}})
  searchTerm.value = ' '; //Clear SearchBox
};
</script>
<template>
<input  
      type="text" 
      v-model.trim="searchTerm"
      @keyup.enter="navigateOnEnter"
      placeholder="Search" 
      class=" w-full py-1 text-center text-lg text-red-500 border border-red-500 rounded-lg focus:outline-none focus:ring-2 focus:ring-rd-500 w-full max-w-lg ml-auto"
    >
    <Button @click="navigateOnEnter" class="bg-red-500 hover:bg-red-600 text-white px-4 py-2 flex items-center rounded-lg ml-1" >
      <i class="pi pi-search" style="font-size: 1.25rem" ></i>  
    </Button>
    <!--
    <RouterLink
    v-model.trim="searchTerm"
    :to="{name: 'cars', query: { term: searchTerm.toLowerCase()
    }}"
    class="bg-red-500 hover:bg-red-600 text-white px-4 py-2 flex items-center rounded-lg ml-1"
  ><i class="pi pi-search" style="font-size: 1.25rem" ></i>
    </RouterLink>-->
</template>