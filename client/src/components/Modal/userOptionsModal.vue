<script setup>
import logoNavName from '@/assets/img/logo-nav-name.png'
import { useModalStore } from '@/stores/modalStore';
import { useAuthStore } from '@/stores/auth';
import { storeToRefs } from 'pinia';
import { RouterLink } from 'vue-router';
const modalStore = useModalStore();
const authStore = useAuthStore();
const { isAuthenticated } = storeToRefs(authStore);
</script>
<template>
    <!--
    <div>
        <p>Login Status: {{ isAuthenticated ? 'Logged In' : 'Logged Out' }}</p>
    </div>-->
<div class="form py-2">
    <div class="grid grid-cols-1 bg-white">
        <div class="py-2">
            <img class="w-30 mx-auto" :src="logoNavName" alt="Logo">
      </div>
      <div class="grid grid-cols-1 text-center py-0 px-2 w-40 justify-self-center">
        
        <router-link v-if="!isAuthenticated" 
        to="/login" class="text-red-500 hover:text-red-700">
        <span @click="modalStore.closeModal">Login</span>
        </router-link>
        
     <!--  
      <button v-if="!isAuthenticated" @click="modalStore.openModal('userLogin')" class="bg-white text-red-500
                     hover:text-red-700
                    px-2 py-2">Login</button>
    -->
                     <button v-if="isAuthenticated" @click="authStore.logout()" class="bg-white text-red-500
                     hover:text-red-700
                    px-2 py-2">
                    Logout
                     </button>
<!-- Chose To End The Application Here As It Shocases Everything I Want It To - Leaving These In Case I Decide To Build More Later -->
 <!--
                    <button v-if="isAuthenticated" class="bg-white text-red-500
                     hover:text-red-700
                    px-2 py-2">
                    My Listings
                    </button>

                    <button v-if="isAuthenticated" class="bg-white text-red-500
                     hover:text-red-700
                    px-2 py-2">
                    My Account
                    </button>
-->
                    <router-link v-if="!isAuthenticated" 
        to="/createUser" class="text-red-500 hover:text-red-700">
        <span @click="modalStore.closeModal">Create Account</span>
        </router-link>
     </div>
    </div>
  </div>
</template>
<style scoped>
.form {
        display: flex;
        flex-direction: column;
        width: auto;
        /*height: auto;*/
        padding: 8px;
        width: 20vw;
        height: 60vh;
           label {
           font-size: 18px;
           font-weight: 500;
           line-height: 20px;
           letter-spacing: 0em;
           text-align: center;
           color: #b91c1c;
           /*padding-top: 12px;*/
           }
       }
</style>