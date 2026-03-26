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

const hasImg = ref(false);
const previewUrls = ref([]);
const images = ref([]);
const imgUploadPaths = ref([]);
const acceptedImgTypes = "image/png, image/jpeg, .png, .jpg, .jpeg";
const maxNumberOfImages = 2;
//const messages = ref('');

const form = reactive({
  type: '',
    title: ' ',
    description: ' ',
    value: ' ',
    location: ' '  
});

const handleSubmit = async() => { 
 await uploadMultipleImages();
if(hasImg.value === false){
  toast.error('Please Upload Images Before Submitting!');
  return;
}
else{
const newCar = {
  userid: userID.value,
  type: form.type,
  title: form.title,
  description: form.description,
  value: form.value,
  location: form.location, 
  imgUrl: imgUploadPaths.value[0],
  imgUrl2: imgUploadPaths.value[1]
}
try{
const response = await axios.post('/api/cars', newCar);
console.log('New Car Data:', newCar);

//npm i vue-toastification@next
//Initialize in main.js 
toast.success('New Car Added!')
router.push(`/cars/${response.data.id}`);
    }
    catch(error){
toast.error('The New Car Was NOT Added!', error);
    }  
  }  
};

/*** Handle multiple image uploads ***/
const onFileChangeMultiple = (event) => {
  images.value = Array.from(event.target.files);
  if (images.value.length > maxNumberOfImages) {
    toast.error(`You can only upload up to ${maxNumberOfImages} images.`);
    removeImages();
    return;
  } 
  //Preview the selected images before uploading
  previewUrls.value = images.value.map(file => URL.createObjectURL(file));
};  

const removeImages = () => {
  for(let i = 0; i < previewUrls.value.length; i++){
    URL.revokeObjectURL(previewUrls.value[i]);
  } 
  previewUrls.value = [];
  images.value = [];
  const fileInput = document.querySelector('input[type="file"][multiple]');
  if (fileInput) {
    fileInput.value = '';
  }   
};  

const uploadMultipleImages = async () => {
  const form = document.getElementById('formMultiple');
  const formData = new FormData(form);

  try {
    const response = await axios.post('/api/upload', formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      },
      withCredentials: true
    });

imgUploadPaths.value = response.data.imgUrls.map(path => path);
    hasImg.value = true;
    removeImages();
    console.log('Upload successful');
  } catch (error) {
    //messages.value = 'Upload failed';
    hasImg.value = false;
    console.log('Upload failed:', error);
  }
};  
</script>
<template>
    <section >
      <div class="container m-auto max-w-2xl py-10">       
        <div class="bg-white px-6 py-2 mb-0 shadow-md rounded-t-md border m-4 md:m-0 border-b-0 border-red-500" >

<!--Form for multiple image upload-->
    <form id="formMultiple" @submit.prevent="uploadMultipleImages()">
  <h2 class="text-3xl text-center font-semibold mb-6 text-red-500 mt-4">Add Car</h2>
  <div class="flex flex-row items-center justify-center mt-4">
      <input id="imgInput" ref="images" type="file" multiple :accept="acceptedImgTypes" @change="onFileChangeMultiple" name="images" style="display: none;" required />
      <label class="bg-red-500 py-2 px-2 m-4 hover:bg-red-600 text-white text-center font-bold rounded-full focus:outline-none focus:shadow-outline w-50" for="imgInput">Choose Images</label>
      </div>
        <div v-if="previewUrls.length > 0"> 
          <div class="flex flex-col space-y-4 items-center justify-center">
            <p class="text-xl font-bold">Preview: Images To Be Uploaded</p>
            <div class="grid grid-cols-2 md:grid-cols-2 gap-4">
              <img v-for="(url, index) in previewUrls" :key="index" :src="url" class="max-w-36 rounded-md" alt="Image Preview"/>
            </div>
          <div>
          <button @click="removeImages(index)" class="bg-red-500 hover:bg-red-600 text-white font-bold m-4 py-2 px-2 max-w-32 rounded-full w-full focus:outline-none focus:shadow-outline h-10">Remove Images</button>
          </div>
        </div>
       </div>
       <!--For Testing Purposes-->
       <!--
       <p>{{ messages }}</p>
     
      <div v-if="imgUploadPaths.length > 0">
        <p>Path To Uploaded Images: </p>
        <p>{{ imgUploadPaths }}</p>
     <br/>  
          <div v-for="(url, index) in imgUploadPaths" :key="index">
            <img :src="`${baseUrl}${url}`" alt="Uploaded Image" style="max-width: 200px;" />
          </div> 
      </div> 
      -->
   </form>  
  </div> 
        <div
          class="bg-white px-4 py-2 m-4 mb-4 mt-0 shadow-md rounded-b-md border md:m-0 border-t-0 border-red-500">
          <form @submit.prevent="handleSubmit">
            <div class="mb-4">
              <label for="type" class="block text-red-500 font-bold mb-2"
                >Car Type</label>
              <select 
                v-model.trim="form.type"
                id="type"
                name="type"
                class="border rounded border-red-500 w-full py-2 px-3"
                required>
                <option value="hot wheels">Hot Wheels</option>
                <option value="matchbox">Matchbox</option>
                <option value="jada">Jada</option>
              </select>
            </div>
            <div class="mb-4">
              <label class="block text-red-500 font-bold mb-2">Car Listing Name</label>
              <input
                type="text"
                v-model.trim="form.title"
                id="name"
                name="name"
                class="border border-red-500 rounded w-full py-2 px-3 mb-2"
                placeholder="eg. Dodge Charger"
                required/>
            </div>
            <div class="mb-4">
              <label
                for="description"
                class="block text-red-500 font-bold mb-2">Description</label>
              <textarea
                v-model.trim="form.description"
                id="description"
                name="description"
                class="border border-red-500 rounded w-full py-2 px-3"
                rows="4"
                placeholder="Add information about the car. Age, Condition, etc."></textarea>
            </div>
            <div class="mb-4">
              <label for="type" class="block text-red-500 font-bold mb-2"
                >Value</label>
              <select
                v-model.trim="form.value"
                id="value"
                name="value"
                class="border border-red-500 rounded w-full py-2 px-3"
                required>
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
                <option value="$65.00">$65.00</option>
                <option value="$70.00">$70.00</option>
                <option value="$75.00">$75.00</option>
                <option value="$85.00">$85.00</option>
                <option value="$95.00">$95.00</option>
                <option value="$100.00">$100.00</option>
              </select>
            </div>
            <div class="mb-4">
              <label class="block text-red-500 font-bold mb-2">
                Location</label>
              <input
                type="text"
                v-model.trim="form.location"
                id="location"
                name="location"
                class="border border-red-500 rounded w-full py-2 px-3 mb-2"
                placeholder="Car Location"
                required/>
            </div>
            <div>
              <button
                class="bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-4 rounded-full w-full focus:outline-none focus:shadow-outline"
                type="submit">
                Add Car
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
</template>