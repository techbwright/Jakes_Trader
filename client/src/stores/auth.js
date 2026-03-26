import {defineStore} from 'pinia';
import axios from 'axios';
import {ref} from 'vue';
import { useToast } from 'vue-toastification';
import { jwtDecode } from "jwt-decode";
import { useModalStore } from '@/stores/modalStore';
import router from '@/router';

const toast = useToast();

  const error = ref(null);

export const useAuthStore = defineStore('auth', () => {
const modalStore = useModalStore(); //For logout  
const isAuthenticated = ref(false);
const userName = ref('');
const userID = ref('');

//*** User Login ***/
    async function login(userCredentials) {
      // API call and state updates
      error.value = null; // Clear previous errors
      try {
        const response = await axios.post('api/login', userCredentials, {withCredentials: true});
        if (response.status === 201) {
          isAuthenticated.value = true;
         
          //Get username and userID from the token
          const token = response.data.token; // Assuming the token is in the response data
          const decodedToken = jwtDecode(token);
          userName.value = decodedToken.username;
          userID.value = decodedToken.id;
          console.log('Decoded Token:', decodedToken);
           toast.success('Welcome back ' + userName.value + 'User ID: ' + userID.value);
        } 
        else {
          throw new Error('Login failed with status: ' + response.status);
          toast.error('Login Failed! auth 26 Status: ' + response.status);
        }
      } catch (err) {
        error.value = err.message || 'An error occurred during login.';
        console.error('Login failed:', error.value);
        toast.error('Login Failed! auth 39 Error:' + error.value);
      }
    }

/*** User Logout ***/
    function logout() {
      axios.post('api/logout', null, {withCredentials: true});
      isAuthenticated.value = false;
      modalStore.closeModal();
      toast.success('Logout Successful!');
      router.push('/'); 
    }
    return {
      userName,
      userID,
      isAuthenticated,
      login,
      logout,
      error
    };
});


