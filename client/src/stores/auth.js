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
const isInitialized = ref(false); // To track if the store has been initialized
const userName = ref('');
const userID = ref('');

//***Check if user is already authenticated ***/
    async function checkAuth() {
  try {
    console.log('Checking authentication status...');
    // withCredentials sends 'Jakes_JWT_Cookie'
    const response = await axios.get('api/checkAuth', { withCredentials: true });
    
    // Server should return { authenticated: true, user: { username: '...', id: '...' } }
    if (response.status === 200 && response.data.authenticated) {
      isAuthenticated.value = true;
      console.log('User verified via cookie');
    } else {
      isAuthenticated.value = false;
    }
  } catch (err) {
    // If Express sends 401, it lands here
    console.error('Session expired or no cookie found');
    isAuthenticated.value = false;
  } finally {
    isInitialized.value = true; 
  }
}

//*** User Login ***/
    async function login(userCredentials) {
      // API call and state updates
      error.value = null; // Clear previous errors
      try {
        const response = await axios.post('api/login', userCredentials, {withCredentials: true});
        if (response.status === 201) {
          isAuthenticated.value = true;
         
          //Get username and userID from the token
          const token = response.data.token;
          const decodedToken = jwtDecode(token);
          userName.value = decodedToken.username;
          userID.value = decodedToken.id;
          console.log('Decoded Token:', decodedToken);
           toast.success('Welcome back ' + userName.value);
        } 
        else {
          //toast.error('Login Failed! auth 61 Status: ' + response.status);
          throw new Error('Login failed with status: ' + response.status);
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
      isInitialized,
      login,
      logout,
      error,
      checkAuth,
    };
});


