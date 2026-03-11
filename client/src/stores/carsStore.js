import { defineStore } from 'pinia'
import { reactive, ref, computed } from 'vue';

export const useCarsStore = defineStore('cars', () => {
  const addCarForm = reactive({
  type: '',
    title: ' ',
    description: ' ',
    value: ' ',
    location: ' '  
});
  return{
addCarForm
  }
})