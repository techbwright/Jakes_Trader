<script setup>
//import carData from '@/cars.json' 
//import {reactive, defineProps, onMounted, computed} from 'vue'
import {reactive, onMounted, computed} from 'vue'
import CarListing from './CarListing.vue';
import { RouterLink, useRoute } from 'vue-router';
//npm i axios
import axios from 'axios';
import PulseLoader from 'vue-spinner/src/PulseLoader.vue';
const route = useRoute();
const searchTerm = route.query.term;
defineProps({
    limit: Number,
    showButton: {
        type: Boolean,
        default: false
    },
})
const state = reactive({
cars: [],
isLoading: true
//npm i vue-spinner
});
onMounted(async ()=>{
    try{
//const response = await axios.get('http://localhost:8000/cars');
//Use Proxy instead, -Can't use localhost if we deploy 
//We can use '/api/ ' instead. 
//Proxy setup in vite.config.
const response = await axios.get('/api/cars');
//const response = await axios.get('http://localhost:8080/cars');
 
//Brandcard Filter - By type
if(searchTerm === undefined){//brandFilter === undefined){
   state.cars = response.data; 
    
}
else{
    state.cars = 
    response.data.filter(c => {
        return(
            c.type.toLowerCase().includes(searchTerm)||
            c.title.toLowerCase().includes(searchTerm)||
            c.description.toLowerCase().includes(searchTerm))
         } )
}
    }
    catch(error){
console.error('Error Fetching Cars! ', error);
    } finally{
        state.isLoading = false;
    };     
});
</script>
<template>
    <section class="bg-blue-50 px-4 py-10">
<div class="container-xl lg:container m-auto">
<h2 class="text-3xl font-bold text-red-500 mb-6 text-center">
    Browse Cars
</h2>

<!--Show spinner while loading is true-->
<div v-if="state.isLoading" class="text-center text-grey-500 py-6">
    <PulseLoader/>
</div>
<!--show Listing When Done Loading-->
<div v-else class="grid grid-cols-1 md:grid-cols-3 gap-6">
    <!--limit number of cars to show, if no limit then show all of them-->
<CarListing v-for="car in state.cars.slice(0, limit || state.cars.length)" :key="car.idcars" :car="car" />  
  
</div>
</div>
    </section>
    <section v-if="showButton" class="m-auto max-w-lg my-10 px-6">
      <RouterLink
        to="/cars"
        class="block bg-black text-white text-center py-4 px-6 rounded-xl hover:bg-gray-700"
        >View All Cars</RouterLink
      >
    </section>
</template>