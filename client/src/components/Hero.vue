<script setup>
import BrandCards from '../components/BrandCards.vue';
</script>
<template>
    <!-- Hero -->
    <section class="bg-white py-4 mb-4">
      <div
        class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center">
        <div 
    v-motion
    :initial="{ opacity: 0.1, x: 85 }"
    :animate="{ opacity: 1, x: 0}" 
    :transition="{ duration: 1.2}"
  >
    <img 
      src="../assets/img/logo.png" 
      alt="Jake's Logo" 
      class="rounded-lg py-0 w-50"
    />
  </div>
      <div v-motion 
      :initial="{ opacity: 0.1, y: 30 }" 
      :animate="{ opacity: 1, y: 0 }" 
      :transition="{ duration: .9 }"
       class="py-0">
        <brand-cards/>
      </div>    
      </div>
      
    </section>
</template>