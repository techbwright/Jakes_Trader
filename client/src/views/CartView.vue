<script setup>
import { reactive, onMounted, ref } from 'vue';
import { useAuthStore } from '@/stores/auth';
import axios from 'axios';
import { useRoute, RouterLink, useRouter } from 'vue-router';
import { useToast } from 'vue-toastification';

const authStore = useAuthStore();
const toast = useToast();
const route = useRoute();
const router = useRouter();
const currentUserID = ref('');
const carId = ref('');
const state = reactive({
  cartItems: []
});

onMounted(async () => { 
  try {
    //const response = await axios.get('/api/auth/user');
    currentUserID.value = authStore.userID.valueOf();
    console.log('Cart Current User ID:', currentUserID.value);

        await getCartItems();
  } catch (error) {
    console.error('Error fetching user data:', error);
    toast.error('Error fetching user data');
  }
});

const getCartItems = async () => {
  try {
    const response = await axios.get(`/api/cars/cart/${currentUserID.value}`);
    state.cartItems = response.data;
    console.log('Cart Items:', state.cartItems);
  } catch (error) {
    console.error('Error fetching cart items:', error);
    toast.error('Error fetching cart items');
  }
};

const buyNow = async (carId) => {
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

const removeCartItem = async (carId) => {
  try {
    const confirm = window.confirm('Are You Sure You Want To Remove This Car From Your Cart?');
    if (confirm) {
      await axios.put(`/api/cars/${currentUserID.value}/removefromcart/${carId}`);
      toast.success('Car Removed From Cart!');
      await getCartItems();
    }
  } catch (error) {
    console.error('Error Removing Car From Cart', error);
    toast.error('There Was An Error Removing The Car From Your Cart.');
  }
};
</script>
<template>
  <div class="container m-auto max-w-2xl py-24">
    <h2 class="text-3xl text-center font-semibold mb-6">Cart</h2>

<div class="overflow-x-auto">
  <table class="min-w-full divide-y divide-gray-200 shadow-sm">
    <thead class="bg-gray-50">
      <tr>
        <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
          Type
        </th>
        <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
          Title
        </th>
        <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
            Price
        </th>
        <th class="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
          Actions
        </th>
      </tr>
    </thead>
    <tbody class="bg-white divide-y divide-gray-200">
      <tr v-for="cartItem in state.cartItems" :key="cartItem.listingid">
        <td class="px-6 py-4 whitespace-nowrap">
          <div class="text-sm font-medium text-gray-900">{{ cartItem.type }}</div>
        </td>
        <td class="px-6 py-4 whitespace-nowrap">
          <div class="text-sm text-gray-500">{{ cartItem.title }}</div>
        </td>
        <td class="px-6 py-4 whitespace-nowrap">
          <div class="text-sm text-gray-500">${{ cartItem.value }}</div>
        </td>
        <td class="px-6 py-4 whitespace-nowrap text-center text-sm font-medium">
            <div class="flex space-x-2 justify-center">
          <button @click="buyNow(cartItem.listingid)" class="bg-red-500 hover:bg-red-600 text-white font-bold text-xs py-1 px-2 rounded-full focus:outline-none focus:shadow-outline block">
                Buy Now
          </button>
            <button @click="removeCartItem(cartItem.listingid)" class="bg-neutral-600 hover:bg-black text-white font-bold text-xs py-1 px-2 rounded-full focus:outline-none focus:shadow-outline block">
                Remove
            </button>
            </div>
        </td>
      </tr>
    </tbody>
  </table>
</div>

  </div>
</template> 