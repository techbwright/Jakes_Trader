<script setup>
import { RouterLink } from 'vue-router';
</script>
<template>
    <!-- Go Back -->
    <section>
      <div class="container m-auto py-6 px-6">
        <RouterLink
          to="/cars"
          class="text-red-500 hover:text-red-600 flex items-center"
        >
          <i class="pi pi-arrow-circle-left mr-3"></i> Back to Car Listings
        </RouterLink>
      </div>
    </section>
</template>