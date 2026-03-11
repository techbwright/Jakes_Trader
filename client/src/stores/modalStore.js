import { defineStore } from 'pinia'
import {  ref, computed } from 'vue';
export const useModalStore = defineStore('modals',() => {
   
let modalIsActive = ref(false);
const currentContentId = ref('');
 
function openModal(id){
    modalIsActive.value = true;
    currentContentId.value = id;
}
    
function closeModal(){
    modalIsActive.value = false;
    currentContentId.value = '';  
}
/*function openUserOptionsModal(){
    userOptionsModalIsActive.value = true;
}*/
/*
function closeUserOptionsModal(){
    userOptionsModalIsActive.value = false;
};*/

  return { openModal, closeModal, modalIsActive, currentContentId }
});//openUserOptionsModal, userOptionsModalIsActive