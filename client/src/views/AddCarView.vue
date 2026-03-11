<script setup>
import router from '@/router';
import { reactive, ref } from 'vue';
import { useToast } from 'vue-toastification';
import axios from 'axios';
import { useAuthStore } from '@/stores/auth';
import { storeToRefs } from 'pinia';

const authStore = useAuthStore();
const { userID } = storeToRefs(authStore);
const toast = useToast();

const imgUrlServer = ref('');

const form = reactive({
  //imgFile: ref(''),
  type: '',
    title: ' ',
    description: ' ',
    value: ' ',
    location: ' '  
});

const handleSubmit = async() => { 
await upLoadImage();
const newCar = {
  userid: userID.value,
  type: form.type,
  title: form.title,
  description: form.description,
  value: form.value,
  location: form.location, 
  imgUrl: imgUrlServer.value
}
try{
const response = await axios.post('/api/cars', newCar);
//toast.info('addCar userid: ' + newCar.userid);
console.log('New Car Data:', newCar);

//npm i vue-toastification@next
//Initialize in main.js 
toast.success('New Car Added!')
router.push(`/cars/${response.data.id}`);
    }
    catch(error){
toast.error('The New Car Was NOT Added!', error);
    }    
};

//*** Handle Image Uploading ***/
const acceptedTypes = "image/png, image/jpeg, .png, .jpg, .jpeg";
const message = ref('');
const imgPreviewUrl1 = ref('');
//TODO Multiple image upload
const onFileChange = (event) => {
  const file = event.target.files[0];
  if (file) {
    //previewUrl.value = URL.createObjectURL(file);
    imgPreviewUrl1.value = URL.createObjectURL(file);
  }
};
const upLoadImage = async () => {
  const imgForm = document.getElementById('imgForm');
  const formData = new FormData(imgForm);

  try {
    const response = await axios.post('/api/upload', formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      },
      withCredentials: true
    });
    //**Path to the image on the server**//
    //const imgUrlServer = response.data.filePath;
    imgUrlServer.value = response.data.filePath;
    message.value = imgUrlServer;
    //console.log(imgUrlServer);
     //toast.success('Image Uploaded Successfully!');

  } catch (error) {
    error.message = error.response.data.message || 'An error occurred during image upload.';
    console.error('Error uploading image:', error.message);
    message.value = 'Upload failed' + error.message;
    toast.error('Image Upload Failed!');   
  }
};
//TODO: Clear the file input and preview on cancel
const onCancel = () => {
  //router.push('/cars');
  URL.revokeObjectURL(imgPreviewUrl1.value);
  imgPreviewUrl1.value = '';
      
  message.value = '';  
};
</script>
<template>
    <section class="bg-red-50">
      <div class="container m-auto max-w-2xl py-10">       
        <div class="bg-white px-6 py-2 mb-0 shadow-md rounded-t-md border m-4 md:m-0 border-b-0" >
          
          <form id="imgForm" @submit.prevent="upLoadImage()">
  <div>
    <h2 class="text-3xl text-center font-semibold mb-6">Add Car</h2>
<div class="flex flex-col items-center justify-center">
  <div v-show="imgPreviewUrl1" class="flex items-center justify-center">
      <img :src="`${imgPreviewUrl1}`" alt="Image Preview" style="max-width: 150px; margin-top: 10px;" />
      </div>
      <div class="flex flex-row items-center justify-center mt-4">
    <input id="imgInput" style="display: none;" type="file" name="image" :accept="acceptedTypes" @change="onFileChange" required />
    <label class="bg-red-500 py-2 px-2 m-4 hover:bg-red-600 text-white text-center font-bold rounded-full focus:outline-none focus:shadow-outline w-50" for="imgInput">Choose Image</label>  
    
      <!--TODO Move button-->
      <!--
      <button type="button" @click="onCancel"class="bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-4 m-4 max-w-32 rounded-full w-full focus:outline-none focus:shadow-outline h-10" value="">Cancel</button>
      -->
      <button type="button" @click="onCancel"class="bg-red-500 hover:bg-red-600 text-white font-bold m-4 py-2 px-2 max-w-32 rounded-full w-full focus:outline-none focus:shadow-outline h-10" value="">Remove</button>
      </div>
</div>
      <div >{{ message }}
     <br/>
      </div>
      </div>
      
   </form>
          </div> 
        <div
          class="bg-white px-4 py-2 m-4 mb-4 mt-0 shadow-md rounded-b-md border md:m-0 border-t-0"
        >
          <form @submit.prevent="handleSubmit">
            <!--
            <h2 class="text-3xl text-center font-semibold mb-6">Add Car</h2>-->
            <div class="mb-4">
              <label for="type" class="block text-gray-700 font-bold mb-2"
                >Car Type</label
              >
              <select 
                v-model.trim="form.type"
                id="type"
                name="type"
                class="border rounded w-full py-2 px-3"
                required
              >
                <option value="hot wheels">Hot Wheels</option>
                <option value="matchbox">Matchbox</option>
                <option value="jada">Jada</option>
              </select>
            </div>
            <div class="mb-4">
              <label class="block text-gray-700 font-bold mb-2"
                >Car Listing Name</label
              >
              <input
                type="text"
                v-model.trim="form.title"
                id="name"
                name="name"
                class="border rounded w-full py-2 px-3 mb-2"
                placeholder="eg. Dodge Charger"
                required
              />
            </div>
            <div class="mb-4">
              <label
                for="description"
                class="block text-gray-700 font-bold mb-2"
                >Description</label
              >
              <textarea
                v-model.trim="form.description"
                id="description"
                name="description"
                class="border rounded w-full py-2 px-3"
                rows="4"
                placeholder="Add information about the car. Age, Condition, etc."
              ></textarea>
            </div>
            <div class="mb-4">
              <label for="type" class="block text-gray-700 font-bold mb-2"
                >Value</label
              >
              <select
                v-model.trim="form.value"
                id="value"
                name="value"
                class="border rounded w-full py-2 px-3"
                required
              >
                <option value="$2.00">$2.00</option>
                <option value="$3.00">$3.00</option>
                <option value="$4.00">$4.00</option>
                <option value="$5.00">$5.00</option>
                <option value="$8.00">$8.00</option>
                <option value="$10.00">$10.00</option>
                <option value="$15.00">$15.00</option>
                <option value="$18.00">$18.00</option>
                <option value="$20.00">$20.00</option>
                <option value="$25.00">$25.00</option>
                <option value="$30.00">$30.00</option>
                <option value="$35.00">$35.00</option>
                <option value="$40.00">$40.00</option>
                <option value="$45.00">$45.00</option>
                <option value="$50.00">$50.00</option>
              </select>
            </div>
            <div class="mb-4">
              <label class="block text-gray-700 font-bold mb-2">
                Location
              </label>
              <input
                type="text"
                v-model.trim="form.location"
                id="location"
                name="location"
                class="border rounded w-full py-2 px-3 mb-2"
                placeholder="Car Location"
                required
              />
            </div>
            <div>
              <button
                class="bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-4 rounded-full w-full focus:outline-none focus:shadow-outline"
                type="submit"
              >
                Add Car
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
</template>