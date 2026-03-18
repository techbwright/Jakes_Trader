<script setup>
import axios from 'axios';
import { reactive, ref } from 'vue';
import logoNavName from '@/assets/img/logo-nav-name.png';
import { RouterLink } from 'vue-router';
import { useRouter } from 'vue-router';
import { useToast } from 'vue-toastification';
const router = useRouter();
const toast = useToast();

const createUserForm = reactive({
username: '',
password: '',
email: '' 
});
const handleSubmit = async() => {   
const userData = {
  username: createUserForm.username,
  password: createUserForm.password, 
  email: createUserForm.email
};
/** Create The New User Account ***/
try {
  console.log('New User Data:', userData);
  const response = await axios.post('/api/register', userData);
  
  toast.success('Account created successfully! Please log in.');
    router.push('/');
 } catch (error)
 {
    toast.error('Account Creation Failed! createUser 55');
  }     
}


</script>
<template>
    <section class="bg-red-50">
      <div class="container m-auto max-w-3xl py-10">
         <form id="createUserForm" @submit.prevent="handleSubmit()" class="flex items-center justify-center">
          <div class="form py-4 w-xl">
            <div class="grid grid-cols-1 bg-white">
             <div>
               <img class="w-40 mx-auto" :src="logoNavName" alt="Logo">
                <h1 class="text-red-700 text-center text-4xl mb-6">Create Account</h1>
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