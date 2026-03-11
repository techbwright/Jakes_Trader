<script setup>
import Navbar from '@/components/Navbar.vue'
import { RouterView, useRoute } from 'vue-router';
import { useModalStore } from './stores/modalStore';
import ModalWindow from './components/Modal/ModalWindow.vue';
import addUserModal from './components/Modal/addUserModal.vue'; 
import userLoginModal from './components/Modal/userLoginModal.vue'; 
import UserOptionsModal from './components/Modal/userOptionsModal.vue';
const modalStore = useModalStore(); 
const route = useRoute();
</script>

<template> 
  <Navbar />
  <router-view :key="route.fullPath"></router-view>
<ModalWindow>
  <!--<userLoginModal/>-->
  <!--<UserOptionsModal/>-->
</ModalWindow>
</template>
<style>

</style>
