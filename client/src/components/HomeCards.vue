<script setup>
import { RouterLink } from 'vue-router';
import Card from './Card.vue';
</script>
<template>
<!-- Buyers and Sellers -->
    <section class="py-4">
      <div class="container-xl lg:container m-auto">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 rounded-lg">
          <Card>
            <h2 class="text-2xl font-bold">For Buyers</h2>
            <p class="mt-2 mb-4">
              Browse For Cars!
            </p>
            <RouterLink
              to="/cars"
              class="inline-block bg-black text-white rounded-lg px-4 py-2 hover:bg-gray-700"
            >
              Browse Cars
            </RouterLink>
          
          </Card>
          <Card bg="bg-red-100">
            <h2 class="text-2xl font-bold">For Sellers</h2>
            <p class="mt-2 mb-4">
              List Your Cars And Make Some Deals!
            </p>
            <RouterLink
              to="/cars/add"
              class="inline-block bg-red-500 text-white rounded-lg px-4 py-2 hover:bg-red-600"
            >
              Add Car
            </RouterLink>
         </Card>
        </div>
      </div>
    </section>
    </template>