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
email: '',
passwordConfirm: '',
home_address: '',
home_city: '',
home_state:'',
home_zip: '',
home_country: '',
isShippingDifferent: false,
shipping_address: '',
shipping_city: '',
shipping_state: '',
shipping_zip: '',
shipping_country: ''
});
const handleSubmit = async() => {   
const userData = {
username: createUserForm.username,
password: createUserForm.password, 
email: createUserForm.email,
home_address: createUserForm.home_address,
home_city: createUserForm.home_city,
home_state: createUserForm.home_state,
home_zip: createUserForm.home_zip,
home_country: createUserForm.home_country,
shipping_address: createUserForm.shipping_address,
shipping_city: createUserForm.shipping_city,
shipping_state: createUserForm.shipping_state,
shipping_zip: createUserForm.shipping_zip,
shipping_country: createUserForm.shipping_country
};
/** Create The New User Account ***/
try {
  console.log('New User Data:', userData);
  const response = await axios.post('/api/register', userData);
  
  toast.success('Account created successfully! Please log in.');
    router.push('/');
 } catch (error)
 {
    toast.error('Account Creation Failed! createUser 53');
  }     
}
</script>
<template>
    <section class="py-2">
      <div class="container-xl lg:container m-auto">
         <form id="createUserForm" @submit.prevent="handleSubmit()" class="flex  justify-center">
          <div class="form py-2 px-4">
               <img class="w-40 mx-auto mt-6" :src="logoNavName" alt="Jake'sLogo">
                <h1 class="text-red-700 text-center text-4xl m-6">Create A New Account</h1>

       <div class="grid grid-cols-1 md:grid-cols-2 gap-1">
      <div class="text-center p-2">
        <label for="email" class="text-red-700 text-lg">Email</label><br/>
      <input type="text"
      v-model.trim="createUserForm.email"
      name="email"
       class="text-center text-lg text-red-500 border border-red-500 rounded-lg focus:outline-none focus:ring-2 focus:ring-rd-500"   
       placeholder=" "
       required>
       </div>

       <div class="text-center p-2">
      <label for="userName" class="text-red-700 text-lg ">User Name</label><br/>
      <input type="text"
      v-model.trim="createUserForm.username"
      name="userName"
       class="text-center text-lg text-red-500 border border-red-500 rounded-lg focus:outline-none focus:ring-2 focus:ring-rd-500 "  
       placeholder=" "
       required>
       </div>
       
       <div class="text-center p-2">
      <label for="password" class="text-red-700 text-lg ">Password</label><br/>
      <input type="text"
      v-model.trim="createUserForm.password"
      name="password"
       class="text-center text-lg text-red-500 border border-red-500 rounded-lg focus:outline-none focus:ring-2 focus:ring-rd-500"   
       placeholder=" "
       required>
       </div>
      <div class="text-center p-2">
      <label for="password confirm" class="text-red-700 text-lg ">Confirm Password</label><br/>
      <input type="text"
      v-model.trim="createUserForm.passwordConfirm"
      name="password confirm"
       class="text-center text-lg text-red-500 border border-red-500 rounded-lg focus:outline-none focus:ring-2 focus:ring-rd-500"   
       placeholder=" "
       required>
      </div>
          
      <div class="text-center p-2">
      <label for="home_address" class="text-red-700 text-lg mt-20">Street Address</label><br/>
      <input type="text"
      v-model.trim="createUserForm.home_address"
      name="home_address"
       class="text-center text-lg text-red-500 border border-red-500 rounded-lg focus:outline-none focus:ring-2 focus:ring-rd-500"   
       placeholder=" "
       required>
       </div>

       <div class="text-center p-2">
      <label for="home_city" class="text-red-700 text-lg mt-20">City</label><br/>
      <input type="text"
      v-model.trim="createUserForm.home_city"
      name="home_city"
       class="text-center text-lg text-red-500 border border-red-500 rounded-lg focus:outline-none focus:ring-2 focus:ring-rd-500"   
       placeholder=" "
       required>
        </div>
      
        <div class="text-center p-2">
      <country-select name="home_country" v-model="createUserForm.home_country" :country="createUserForm.home_country" topCountry="US" :shortCodeDropdown="true"
      class="text-center text-lg text-red-500 border border-red-500 rounded-lg focus:outline-none focus:ring-2 focus:ring-rd-500" required/>
       </div>
       
       <div class="text-center p-2">
      <region-select name="home_state" v-model="createUserForm.home_state" :country="createUserForm.home_country" :region="region" :shortCodeDropdown="true"
      class="text-center text-lg text-red-500 border border-red-500 rounded-lg focus:outline-none focus:ring-2 focus:ring-rd-500" required/>
       </div>
      
      <div class="text-center p-2">
     <label for="home_zip" class="text-red-700 text-lg mt-20">Zip Code</label><br/>
      <input type="text"
      v-model.trim="createUserForm.home_zip"
      name="home_zip"
       class="text-center text-lg text-red-500 border border-red-500 rounded-lg focus:outline-none focus:ring-2 focus:ring-rd-500"   
       placeholder=" "
       required>
       </div>
      
      <label class="text-red-700 text-lg mt-8 flex items-center justify-center gap-2">
      <input type="checkbox" v-model="createUserForm.isShippingDifferent" class="relative size-5 appearance-none rounded border-2 border-red-500 bg-white checked:bg-red-500 checked:after:content-[''] checked:after:absolute checked:after:left-[5px] checked:after:top-[1px] checked:after:h-[10px] checked:after:w-[5px] checked:after:rotate-45 checked:after:border-b-2 checked:after:border-r-2 checked:after:border-white transition-all cursor-pointer" />
      Add A Different Address For Shipping If Needed.
    </label>
      <!-- Shipping Address Section -->
      <div v-if="createUserForm.isShippingDifferent" class="text-center p-2">
      <label for="shipping_address" class="text-red-700 text-lg mt-20">Shipping Address</label><br/>
      <input type="text"
      v-model.trim="createUserForm.shipping_address"
      name="shipping_address"
       class="text-center text-lg text-red-500 border border-red-500 rounded-lg focus:outline-none focus:ring-2 focus:ring-rd-500"   
       placeholder=" "
       required>
       </div>

       <div v-if="createUserForm.isShippingDifferent" class="text-center p-2">
      <label for="shipping_city" class="text-red-700 text-lg mt-20">Shipping City</label><br/>
      <input type="text"
      v-model.trim="createUserForm.shipping_city"
      name="shipping_city"
       class="text-center text-lg text-red-500 border border-red-500 rounded-lg focus:outline-none focus:ring-2 focus:ring-rd-500"   
       placeholder=" "
       required>
        </div>
        
       <div v-if="createUserForm.isShippingDifferent" class="text-center p-2">
      <country-select name="shipping_country" v-model="createUserForm.shipping_country" :country="createUserForm.shipping_country" topCountry="US" :shortCodeDropdown="true"
      class="text-center text-lg text-red-500 border border-red-500 rounded-lg focus:outline-none focus:ring-2 focus:ring-rd-500" required/>
       </div>
       
       <div v-if="createUserForm.isShippingDifferent" class="text-center p-2">
      <region-select name="shipping_state" v-model="createUserForm.shipping_state" :country="createUserForm.shipping_country" :region="region" :shortCodeDropdown="true"
      class="text-center text-lg text-red-500 border border-red-500 rounded-lg focus:outline-none focus:ring-2 focus:ring-rd-500" required/>
       </div>
       
      <div v-if="createUserForm.isShippingDifferent" class="text-center p-2">
     <label for="shipping_zip" class="text-red-700 text-lg mt-20">Shipping Zip Code</label><br/>
      <input type="text"
      v-model.trim="createUserForm.shipping_zip"
      name="shipping_zip"
       class="text-center text-lg text-red-500 border border-red-500 rounded-lg focus:outline-none focus:ring-2 focus:ring-rd-500"   
       placeholder=" "
       required>
       </div>
       </div> 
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
   </form>       
  </div>
 </section>
</template>