<script setup>
import router from '@/router';
import { reactive, onMounted, ref } from 'vue';
import { useToast } from 'vue-toastification';
import { useRoute } from 'vue-router';
import axios from 'axios';
const imgUrlServer = ref('');
const CurrentImgUrl = ref('');
const route = useRoute();
const carId = route.params.id;
const form = reactive({
  type: ' ',
  title: ' ',
  description: ' ',
  value: ' ',
  location: ' '
});
const state = reactive({
    car:{},
    isLoading: true
});
const toast = useToast();
const handleSubmit = async() => {
await upLoadImage(); 
const updatedCar = {
  type: form.type,
  title: form.title,
  description: form.description,
  value: form.value,
  location: form.location,
  imgUrl: imgUrlServer.value
}

try{
  console.log('This is the updatedCar:', updatedCar);
  console.log('This is the carId:', carId);
const response = await axios.put(`/api/cars/${carId}`, updatedCar);
//npm i vue-toastification@next
//Initialize in main.js 
toast.success('Car Updated!');
//router.push(`/cars/${carId}`);
    }
    catch(error){
console.error('Error Fetching The Car ', error);
toast.error('The Car Was NOT Updated!');
    }   
};

//*** Handle Image Uploading ***/
/*** TODO: Check current img exists and use it in the update if a new img is not chosen by the user */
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
/*** TODO: Multiple Image input instead of single ***/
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
    
    message.value = 'Upload failed';
    toast.error('Image Upload Failed!');   
  }
};

const onCancel = () => {
  //router.push('/cars');
  URL.revokeObjectURL(imgPreviewUrl1.value);
  imgPreviewUrl1.value = '';
      
  message.value = '';  
};

let USDollar = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
});
onMounted(async () => {
    try {
       const response = await axios.get(`/api/cars/${carId}`);
state.car = response.data;
//console.log('state',state.car);
CurrentImgUrl.value = 'http://localhost:8080/api' + state.car.imgUrl;
//Populate inputs
form.type = state.car.type.trim().toLowerCase();
form.title = state.car.title;
form.description = state.car.description;
//Converted back to decimal on server.
form.value = USDollar.format(state.car.value);
form.location = state.car.location;
    } catch (error) {
       console.error('Error Fetching Car.', error);
    } finally{
        state.isLoading = false;
    }
});
</script>
<template>
    <section class="bg-red-50">
      <div class="container m-auto max-w-2xl py-24">


<div class="bg-white px-6 py-2 mb-0 shadow-md rounded-t-md border m-4 md:m-0 border-b-0" >
          
          <form id="imgForm" @submit.prevent="upLoadImage()">
  <div>
    <h2 class="text-3xl text-center font-semibold mb-6">Edit Car</h2>
    <h3 class="text-xl text-center font-semibold mb-6">Current Image</h3>
    <div class="flex flex-col items-center justify-center">
      <img :src="CurrentImgUrl" alt="Current Image" style="max-width: 150px; margin-top: 10px;" />
    </div>
<div class="flex flex-col items-center justify-center">
  <div v-show="imgPreviewUrl1" class="flex items-center justify-center">
      <img :src="`${imgPreviewUrl1}`" alt="Image Preview" style="max-width: 150px; margin-top: 10px;" />
      </div>
      <div class="flex flex-row items-center justify-center mt-4">
    <input id="imgInput" style="display: none;" type="file" name="image" :accept="acceptedTypes" @change="onFileChange" required />
    <label class="bg-red-500 py-2 px-2 m-4 hover:bg-red-600 text-white text-center font-bold rounded-full focus:outline-none focus:shadow-outline w-50" for="imgInput">Choose Image</label>  
    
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
          class="bg-white px-4 py-2 m-4 mb-4 mt-0 shadow-md rounded-b-md border md:m-0 border-t-0">
          <form @submit.prevent="handleSubmit">
            
            <div class="mb-4">
              <label for="type" class="block text-gray-700 font-bold mb-2">Car Type</label>
              <select v-model.trim="form.type"
                id="type"
                name="type"
                class="border rounded w-full py-2 px-3"
                required>
                <option value="hot wheels">Hot Wheels</option>
                <option value="matchbox">Matchbox</option>
                <option value="jada">Jada</option>
              </select>
            </div>
            <div class="mb-4">
              <label class="block text-gray-700 font-bold mb-2">Car Listing Name</label>
              <input
                type="text"
                v-model.trim="form.title"
                id="name"
                name="name"
                class="border rounded w-full py-2 px-3 mb-2"
                placeholder="eg. Chevy Corvette"
                required
              />
            </div>
            <div class="mb-4">
              <label for="description" class="block text-gray-700 font-bold mb-2">Description</label>
              <textarea
                v-model.trim="form.description"
                id="description"
                name="description"
                class="border rounded w-full py-2 px-3"
                rows="4"
                placeholder="Add any info about the car. Age, Condition, etc"
              ></textarea>
            </div>
            <div class="mb-4">
              <label for="value" class="block text-gray-700 font-bold mb-2">Value</label>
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
                <option value="$55.00">$55.00</option>
                <option value="$60.00">$60.00</option>
              </select>
            </div>
            <div class="mb-4">
              <label class="block text-gray-700 font-bold mb-2">Location</label>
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
                Update Car
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
</template>