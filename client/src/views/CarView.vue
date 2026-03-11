<script setup>
import { useAuthStore } from '@/stores/auth';
import { storeToRefs } from 'pinia';
import { useRoute, RouterLink, useRouter } from 'vue-router';
import PulseLoader from 'vue-spinner/src/PulseLoader.vue';
import { reactive, onMounted } from 'vue';
import BackButton from '@/components/BackButton.vue';
import { useToast } from 'vue-toastification';
import axios from 'axios';
import { ref } from 'vue';

const authStore = useAuthStore();
const { isAuthenticated } = storeToRefs(authStore);

const route = useRoute();
const router = useRouter();
const toast = useToast();
const carId = route.params.id;
const imageUrl = ref('');
const state = reactive({
  car: {},
  isLoading: true
});
// async
const deleteCar = async () => {
try {
  const confirm = window.confirm('Are You Sure You Want To Delete This Car?');
  if(confirm){
await axios.delete(`/api/cars/${carId}`);
  toast.success('Car Deleted!');
  router.push('/cars');
  }
} catch (error) {
  console.error('Error Deleting Car', error);
  toast.error('There Was An Error Deleting The Car.');
}
}
onMounted(async ()=>{
    try{
//const response = await axios.get(`http://localhost:8000/cars/${carId}`);
//Use Proxy instead -Can't use localhost if we deploy
//We can use '/api/ ' instead. 
//Proxy setup in vite.config.
const response = await axios.get(`/api/cars/${carId}`);
//const response = await axios.get('/api/cars/2');
state.car = response.data;
imageUrl.value = 'http://localhost:8080/api' + state.car.imgUrl;
console.log( state.car.imgUrl);
    }
    catch(error){
console.error('Error Fetching The Car ', error);
    } finally{
        state.isLoading = false;
    };
});

let USDollar = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
});


//console.log( state.car.imgUrl);
//console.log('CarView Image URL: ' + imageUrl);
</script>
<template>
  <BackButton />
<section v-if="!state.isLoading" class="bg-red-50">
      <div class="container m-auto py-10 px-6">
        <div class="grid grid-cols-1 md:grid-cols-70/30 w-full gap-6">
          <main>
           <div class="bg-white p-4 rounded-lg shadow-md">
            <div class="flex items-center justify-center">
              <img class="w-48" :src="imageUrl" alt="Car Image" />
            </div>
           </div>
          <div class="bg-white p-6 rounded-lg shadow-md text-center md:text-left mt-6">
              <div class="text-gray-500 mb-4">              
                {{ state.car.type }}</div>              
              <h1 class="text-3xl font-bold mb-4">{{ state.car.title }}</h1>
              <div class="text-gray-500 mb-4 flex align-middle justify-center md:justify-start">
                <i class="pi pi-map-marker text-orange-700 text-xl mr-2"></i>
                <p class="text-orange-700">{{ state.car.location}}</p>
              </div>
            </div>
            <div class="bg-white p-6 rounded-lg shadow-md mt-6">
              <h3 class="text-red-800 text-lg font-bold mb-6">
                Car Description
              </h3>
              <p class="mb-4">
                {{ state.car.description }}</p>
              <h3 class="text-red-800 text-lg font-bold mb-2">Value</h3>
              <p class="mb-4">{{USDollar.format(state.car.value) }}</p>
            </div>
          </main>
          <!-- Sidebar -->
             <aside>             
            <!-- Manage -->
            <div v-if="isAuthenticated" class="bg-white p-6 rounded-lg shadow-md mt-6">
              <h3 class="text-xl font-bold mb-6">Manage Car</h3>
              <!--state.car.idcars -->
              <RouterLink
                :to="`/cars/edit/${carId}`"
                class="bg-red-500 hover:bg-red-600 text-white text-center font-bold py-2 px-4 rounded-full w-full focus:outline-none focus:shadow-outline mt-4 block">
                Edit Car
              </RouterLink>
              <button @click="deleteCar"
                class="bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-4 rounded-full w-full focus:outline-none focus:shadow-outline mt-4 block">
                Delete Car
              </button>
            </div>
          </aside>        
        </div>
      </div>
    </section>
<!--Show spinner while loading is true-->
<div v-else class="text-center text-grey-500 py-6">
    <PulseLoader/>
</div>
</template>