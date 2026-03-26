import {defineStore} from 'pinia';
import axios from 'axios';
import {ref} from 'vue';
import { useToast } from 'vue-toastification';


const toast = useToast();

  const error = ref(null);

export const useUserStore = defineStore('userStore', () => {
const userName = ref('');
const userID = ref('');

/*** Get User Info ***/
    async function getUserInfo() {
      // API call and state updates
      error.value = null; // Clear previous errors
      try {
        const response = await axios.get('api/userinfo', {withCredentials: true});
        if (response.status === 200) {
          userName.value = response.data.username;
          userID.value = response.data.userid;
          console.log('User Info:', response.data);
        } 
        else {
          throw new Error('Failed to fetch user info with status: ' + response.status);
          toast.error('Failed to Fetch User Info! Status: ' + response.status);
        }
      } catch (err) {
        error.value = err.message || 'An error occurred while fetching user info.';
        console.error('Error fetching user info:', error.value);
        toast.error('Failed to Fetch User Info! Error:' + error.value);
      }
    }

    return {
      userName,
      userID,
      getUserInfo,
      error
    };

}); 
