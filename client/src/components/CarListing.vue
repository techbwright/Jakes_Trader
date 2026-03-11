<script setup>
import { RouterLink } from 'vue-router';
//import {defineProps, ref, computed} from 'vue'
import {ref, computed} from 'vue'
const props = defineProps({
    car: Object
});
//const carId = props.car.idcars;
//**ID feild in the database is idcars**//
const showFullDescription = ref(false);
const toggleFullDescription = ()=>{
  showFullDescription.value = !showFullDescription.value;
} 
const truncatedDescription = computed(()=>{
let description = props.car.description;
if(!showFullDescription.value){
  description = description.substring(0,24) + '...';
}  
return description;
})

let USDollar = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
});
</script>
<template>
   <!-- Car Listing -->
          <div class="bg-white rounded-xl shadow-md relative">
            <div class="p-4">
              <div class="mb-6">
                <div class="text-gray-600 my-2">{{ car.type }}</div>
                <h3 class="text-xl font-bold">{{ car.title }}</h3>
              </div>
              <div class="mb-5">
                <div>{{ truncatedDescription }}</div>
                <button @click="toggleFullDescription" class="text-red-500 hover:text-red-600 mb-5">{{ showFullDescription ? 'Less' : 'More' }}</button>
              </div>
              <h3 class="text-red-500 mb-2">{{ USDollar.format(car.value) }}</h3>
              <div class="border border-gray-100 mb-5"></div>
              <div class="flex flex-col lg:flex-row justify-between mb-4">
                <div class="text-orange-700 mb-3">
                  <!-- Using PrimeIcons here from GitHub
                       npm install primeicons
                       Put Import in main.js
                       import 'primeicons/primeicons.css'-->
                  <i class="pi pi-map-marker text-orange-700"></i>
                  {{ car.location }}
                </div>
                <RouterLink
                  :to="'/cars/' + car.listingid"
                  class="h-[36px] bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg text-center text-sm"
                >
                  Read More
                </RouterLink>
              </div>
            </div>
          </div>  
</template>