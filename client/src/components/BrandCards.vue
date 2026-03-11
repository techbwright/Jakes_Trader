<script setup>
import { RouterLink } from 'vue-router';
//useRouter to set filter for car type.
import Card from './BrandCard.vue';
</script>
<template>
<!-- Brands -->
    <section class="py-0">
      <div class="container-xl lg:container m-auto">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4 p-4 rounded-lg text-center">
          <Card bg="bg-white" class="border border-red-500">
            <img src="./../assets/img/brands/hot-wheels-brand.jpg" alt="Brand"/>
            <p class="text-2xl font-bold py-0">Hot Wheels</p>
            <RouterLink
              :to="{name: 'cars', query: { term: 'hot wheels' }}"
              class="inline-block bg-red-500 text-white rounded-lg px-4 py-2 hover:bg-red-600"
            >
              Browse Cars
            </RouterLink>
          </Card>
          <Card bg="bg-white" class="border border-red-500">
            <div>
            <img src="./../assets/img/brands/matchbox-brand.png" alt="Brand"/>
          </div>
            <h3 class="text-2xl font-bold">Matchbox</h3>
            <RouterLink
              :to="{name: 'cars', query: { term: 'matchbox' }}"
              class="inline-block bg-red-500 text-white rounded-lg px-4 py-2 hover:bg-red-600"
            >
              Browse Cars
            </RouterLink>
         </Card>
         <Card bg="bg-white" class="border border-red-500">
            <div>
            <img src="./../assets/img/brands/jada-brand.png" alt="Brand"/>
          </div>
            <h3 class="text-2xl font-bold">Jada</h3>
            <RouterLink
              :to="{name: 'cars', query: { term: 'jada' }}"
              class="inline-block bg-red-500 text-white rounded-lg px-4 py-2 hover:bg-red-600"
            >
              Browse Cars
            </RouterLink>
         </Card>
        </div>
      </div>
    </section>
    </template>