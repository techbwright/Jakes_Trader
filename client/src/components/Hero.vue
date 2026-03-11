<script setup>
import BrandCards from './BrandCards.vue';
</script>
<template>
    <!-- Hero -->
    <section class="bg-white py-4 mb-4">
      <div
        class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center"
      >
        <img src="./../assets/img/logo.png" alt="Jake's Logo" class="rounded-lg py-0 w-50"/>
      <div class="py-0">
        <brand-cards/>
      </div>     
      </div>
    </section>
</template>