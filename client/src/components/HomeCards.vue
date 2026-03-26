<script setup>
import { reactive, onMounted, ref } from 'vue';
import { RouterLink } from 'vue-router';
import Card from './Card.vue';
import { useAuthStore } from '@/stores/auth';
import { storeToRefs } from 'pinia';

const authStore = useAuthStore();
const { isAuthenticated } = storeToRefs(authStore);
</script>
<template>
<!-- Buyers and Sellers -->
    <section class="py-4">
      <div class="container-xl lg:container m-auto">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 rounded-lg">
          <Card>
            <h2 class="text-2xl font-bold">Find Rare Cars!</h2>
            <p class="mt-2 mb-4">
              Browse Our Selection Of Cars And Find Your Next Ride!
            </p>
            <div>
            <RouterLink
              to="/cars"
              class="inline-block bg-black text-white rounded-lg px-4 py-2 hover:bg-gray-700">
              Browse Cars
            </RouterLink>
          </div>
          </Card>
          <Card bg="bg-red-100">
            <h2 class="text-2xl font-bold">A Great Place To Sell!</h2>
            <p class="mt-2 mb-4">
              List some Cars And Make Some Deals!
              </p>  
              <p v-if="!isAuthenticated">
              -Must Be Logged In-
            </p>
            <div v-if="isAuthenticated">
            <RouterLink
              to="/cars/add"
              class="inline-block bg-red-500 text-white rounded-lg px-4 py-2 hover:bg-red-600">
              Add Car
            </RouterLink>
            </div>  
         </Card>
        </div>
      </div>
    </section>
    </template>