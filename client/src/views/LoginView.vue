<script setup>
import { useAuthStore } from '@/stores/auth';
import { reactive } from 'vue';
import logoNavName from '@/assets/img/logo-nav-name.png';
import { useRouter } from 'vue-router';

const router = useRouter();
const emit = defineEmits(['loginSuccess']);//Close modal
const authStore = useAuthStore();
const loginForm = reactive({
username: '',
password: '' 
});
const handleSubmit = async() => {   
const userCreds = {
  username: loginForm.username,
  password: loginForm.password 
};
await authStore.login(userCreds);
    router.push('/');
    emit('loginSuccess');
};
</script>
<template>
  <section class="bg-red-50">
    <div class="container m-auto max-w-2xl py-10">
     <form id="loginForm" @submit.prevent="handleSubmit()" class="flex items-center justify-center">
      <div class="form py-4 w-xs">
       <div class="grid grid-cols-1 gap-1 bg-white rounded-lg">
        <div>
         <img class="w-40 mx-auto" :src="logoNavName" alt="Logo">
         <h1 class="text-red-500 text-center text-4xl mb-4">Login</h1>
        </div>
      <div class="text-center">
      <label for="userName" class="text-red-700 text-lg">User Name</label>
      </div>
      <div class="text-center">
      <input type="text"
      v-model.trim="loginForm.username"
      name="userName"
      class="text-center text-lg text-red-500 border border-red-500 rounded-lg focus:outline-none focus:ring-2 focus:ring-rd-500 mb-4 w-54"  
      placeholder=" "
      required>
      </div>
      <div class="text-center">
      <label for="password" class="text-red-700 text-lg">Password</label>
      </div>
      <div class="text-center">
      <input type="text"
      v-model.trim="loginForm.password"
      name="password"
       class="text-center text-lg text-red-500 w-54 border border-red-500 rounded-lg focus:outline-none focus:ring-2 focus:ring-rd-500"   
       placeholder=" "
       required>
       <!-- TODO: Forgot Password? Link-->
      </div>     
      <div class="flex justify-center">
      <button 
       class="bg-red-500 text-white
       hover:bg-red-700 hover:text-white
       text-red-700
       rounded-md
       px-8 py-2 mt-8 mb-10
       focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
       type="submit">
       Login
      </button>
      </div>
     </div>
   </div>
  </form>       
 </div>
</section>
</template>