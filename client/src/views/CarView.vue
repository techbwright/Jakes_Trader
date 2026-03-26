<script setup>
import { useAuthStore } from '@/stores/auth';
import { storeToRefs } from 'pinia';
import { useRoute, RouterLink, useRouter } from 'vue-router';
import PulseLoader from 'vue-spinner/src/PulseLoader.vue';
import { reactive, onMounted, ref } from 'vue';
import BackButton from '@/components/BackButton.vue';
import { useToast } from 'vue-toastification';
import axios from 'axios';

const authStore = useAuthStore();
const { isAuthenticated } = storeToRefs(authStore);

const listingOwner = ref('');
const currentUserID = ref('');
const soldToID = ref('');
const route = useRoute();
const router = useRouter();
const toast = useToast();
const carId = route.params.id;
const baseUrl = 'http://localhost:8080/api';
const imageUrl = ref([]);
const state = reactive({
  car: {},
  isLoading: true
});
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

const buyNow = async () => {
  try {
    const confirm = window.confirm('Are You Sure You Want To Buy This Car?');
    if (confirm) {
      //TODO: Handle Point Of Sale (Bank Trasaction), Shipping Details...
      await axios.put(`/api/cars/${currentUserID.value}/buy/${carId}`);
      toast.success('Car Purchased!');
      router.push('/cars');
    }
  } catch (error) {
    console.error('Error Purchasing Car', error);
    toast.error('There Was An Error Purchasing The Car.');
  }
};  

const addToCart = async () => {
  try {
    const confirm = window.confirm('Are You Sure You Want To Add This Car To Your Cart?');
    if (confirm) {
      await axios.put(`/api/cars/${currentUserID.value}/addtocart/${carId}`);
      toast.success('Car Added To Cart!');
      router.push('/cart');
    }
  } catch (error) {
    console.error('Error Adding Car To Cart', error);
    toast.error('There Was An Error Adding The Car To Your Cart.');
  }
};  

onMounted(async ()=>{
    try{
///api proxy setup in vite.config.
const response = await axios.get(`/api/cars/${carId}`);
state.car = response.data;
imageUrl.value.push( state.car.imgUrl, state.car.imgUrl2);
listingOwner.value = state.car.userid;  
soldToID.value = state.car.soldtoid;
console.log('Listing Owner ID:', listingOwner.value);
currentUserID.value = authStore.userID;
console.log('Current User ID:', currentUserID.value);
console.log('Sold To ID:', soldToID.value);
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
</script>
<template>
  <BackButton />
<section v-if="!state.isLoading" class="bg-red-50">
      <div class="container m-auto py-10 px-6">
        <div class="grid grid-cols-1 md:grid-cols-70/30 w-full gap-6">
          <main>
           <div class="bg-white p-4 rounded-lg shadow-md">
            <div class="flex items-center justify-center">
              <div v-if="imageUrl.length > 0" class="flex space-x-4">
                <img v-for="(url, index) in imageUrl" :key="index" class="w-48 rounded-md" :src="`${baseUrl}${url}`" alt="Car Image" />
              </div>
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

                <div class="flex flex-row gap-4 m-auto">
              <h3 class="text-red-800 text-lg font-bold ">Buy It Price</h3>
              
                
                
              <p class="mt-1">{{USDollar.format(state.car.value) }}</p>
             
              
              <button v-if="isAuthenticated && currentUserID !== listingOwner" @click="buyNow" class="bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-4 mt-0 rounded-full focus:outline-none focus:shadow-outline">
                Buy Now
              </button>
              <button v-if="isAuthenticated && currentUserID !== soldToID && listingOwner !== currentUserID" @click="addToCart" class="bg-gray-500 hover:bg-gray-600 text-white font-bold py-2 px-4 mt-0 rounded-full focus:outline-none focus:shadow-outline">
                Add To Cart
              </button>
              </div>
             
            </div>
          </main>
          <!-- Sidebar -->
             <aside>             
            <!-- Manage -->
            <div v-if="isAuthenticated && listingOwner === currentUserID" class="bg-white p-6 rounded-lg shadow-md mt-6">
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