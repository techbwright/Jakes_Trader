<script setup>
import ModalCloseButton from './ModalCloseButton.vue';
import userLoginModal from './userLoginModal.vue';
import userOptionsModal from './userOptionsModal.vue';
import { useModalStore } from '@/stores/modalStore';

import { useAuthStore } from '@/stores/auth';
import { storeToRefs } from 'pinia';
import { ref, computed } from 'vue';
const store = useModalStore();
const authStore = useAuthStore();
const { isAuthenticated } = storeToRefs(authStore);
/*
const closeLoginModal = computed(() => {
    if(isAuthenticated.value === true){
        return store.closeModal();
    }
    return null;
});*/
</script>
<template>
      <Transition name="modal-fade">
            <!--Transision doesn't work on leave with v-show because v-show only toggles the display property - using v-if instead-->
      <div v-if="store.modalIsActive" :class="[store.currentContentId === 'userOptions' ? 'optionsWrapper border-4 border-red-500 rounded-lg shadow-lg' : 'modal-wrapper border-4 border-red-500 rounded-lg shadow-lg']">
       <div class="inner modal" aria-modal="true"
      role="dialog" tabindex="-1">
      
        <div v-if="store.currentContentId === 'userOptions'">
         <div class="flex items-center">
            
          <ModalCloseButton @click="store.closeModal" class="close-btn"/> 
         
          
          <slot>
          <!--Slot for modal content (re-usable)-->
          <userOptionsModal/>
          </slot>
        </div>
      </div>
<div v-else-if="store.currentContentId === 'userLogin'">    
<div class="flex items-center">     
          <ModalCloseButton @click="store.closeModal" class="close-btn"/>          
      <slot>
<!--Slot for modal content (re-usable)-->
 <userLoginModal @loginSuccess="closeLoginModal"/>
      </slot>
</div>
</div>
</div>
</div>
</Transition>
</template>
<style scoped>
/* Transition styles */
.modal-fade-enter-active,
.modal-fade-leave-active {
  transition: opacity 1.0s ease;
}

.modal-fade-enter-from,
.modal-fade-leave-to {
  opacity: 0;
}
/*
.modal-fade-enter-active .modal,
.modal-fade-leave-active .modal {
  transition: transform 1.0s ease;
}

.modal-fade-enter-from .modal,
.modal-fade-leave-to .modal {
  transform: scale(1.1);
}
*/
.modal-wrapper {
       position: fixed;
       left: 50%;
       transform: translate(-50%, -50%);
       /*right: 30%;*/
       top: 50%;
       z-index: 500;
       width: auto;
       height: auto;
       background:white;
       display: grid;
}
.optionsWrapper {
       position: fixed;
       right: 0.5%;
       top: 10%;
       z-index: 500;
       width: auto;
       height: auto;
       background:white;
       display: grid;
}
.inner {
       border-radius: 10px;
       display: flex;
       flex-direction: column;
       position: relative;
       .close-btn {
           position: absolute;
           top: 10px;
           right: 10px;
           cursor: pointer;
           background-color: #fff;
       }
      }
</style>
