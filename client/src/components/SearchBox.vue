<script setup>
import {ref} from 'vue';
import { useRouter } from 'vue-router';

let searchTerm = ref('');
const emit = defineEmits(['toggleNav']);
const router = useRouter();
const navigateOnEnter = () => {
   router.push({name: 'cars', query: { term: searchTerm.value.toLowerCase()}})
  searchTerm.value = ' '; //Clear SearchBox
  emit('toggleNav')
};
</script>
<template>
 <div class="flex flex-row gap-1 w-full justify-center"> 
<input  
      type="text" 
      v-model.trim="searchTerm"
      @keyup.enter="navigateOnEnter"
      placeholder="Search" 
      class=" text-center text-lg text-red-500 border border-red-500 rounded-lg focus:outline-none focus:ring-2 focus:ring-rd-500 w-full max-w-lg "
    />
    <div class="hidden sm:block">
    <button @click="navigateOnEnter" class="bg-red-500 hover:bg-red-600 text-white px-4 py-2 h-full flex items-center rounded-lg ml-0" >
      <i class="pi pi-search"  ></i>  
    </button>
    </div>
    </div>
</template>