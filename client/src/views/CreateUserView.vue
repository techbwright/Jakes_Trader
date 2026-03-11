<script setup>
import { useAuthStore } from '@/stores/auth';
import { reactive } from 'vue';
import logoNavName from '@/assets/img/logo-nav-name.png'
import { ref } from 'vue';
import { storeToRefs } from 'pinia';
import { useModalStore } from '@/stores/modalStore';
import { RouterLink } from 'vue-router';
import { useRouter } from 'vue-router';
const router = useRouter();
const modalStore = useModalStore();
const emit = defineEmits(['loginSuccess']);//Close modal
const authStore = useAuthStore();
const { isAuthenticated } = storeToRefs(authStore);
const createUserForm = reactive({
username: '',
password: '',
email: '' 
});
const handleSubmit = async() => {   
const userCreds = {
  username: loginForm.username,
  password: loginForm.password, 
  email: loginForm.email
};
await authStore.createUser(userCreds);
  
    router.push('/');
    emit('createUserSuccess');
};
</script>
<template>
    <section class="bg-red-50">
      <div class="container m-auto max-w-2xl py-10">
         <form id="loginForm" @submit.prevent="handleSubmit()" class="flex items-center justify-center">
          <div class="form py-4 w-xs">
            <div class="grid grid-cols-1 bg-white">
             <div>
               <img class="w-40 mx-auto" :src="logoNavName" alt="Logo">
                <h1 class="text-red-700 text-center text-4xl mb-6">Login</h1>
            </div>

      <div class="text-center">
      <label for="userName" class="text-red-700 text-lg mt-8">User Name</label><br/>
      <input type="text"
      v-model.trim="createUserForm.username"
      name="userName"
       class="text-center text-lg text-red-500 border border-red-500 rounded-lg focus:outline-none focus:ring-2 focus:ring-rd-500 mb-4 w-54"  
       placeholder=" "
       required>
       <br />
      <label for="password" class="text-red-700 text-lg mt-20">Password</label><br/>
      <input type="text"
      v-model.trim="createUserForm.password"
      name="password"
       class="text-center text-lg text-red-500 w-54 border border-red-500 rounded-lg focus:outline-none focus:ring-2 focus:ring-rd-500"   
       placeholder=" "
       required>
       <br />
       <label for="email" class="text-red-700 text-lg mt-20">Email</label><br/>
      <input type="text"
      v-model.trim="createUserForm.email"
      name="email"
       class="text-center text-lg text-red-500 w-54 border border-red-500 rounded-lg focus:outline-none focus:ring-2 focus:ring-rd-500"   
       placeholder=" "
       required>
      </div><br />
      <br/>
      <div class="flex justify-center py-6 px-2">
      <button class="bg-red-500 text-white
                    hover:bg-red-700 hover:text-white
                    text-red-700
                    rounded-md
                    px-6 py-2 mt-2"
                    type="submit"
                    >Create User
      </button>
      </div>
     </div>
    </div>
   </form>       
  </div>
 </section>
</template>