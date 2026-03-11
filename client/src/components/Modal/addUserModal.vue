<script setup>
//import { useTasksStore } from '@/stores/tasksStore';

//const store = useTasksStore();
//let newTask = {completed: false};
</script>
<template>
<div class="form py-4">
    <div class="grid grid-cols-1 bg-white">
      <h3 class="text-red-700">New User Account</h3>
      <label for="userName">User Name</label><br/>
      <input class="text-center text-lg text-red-500 border border-red-500 rounded-lg focus:outline-none focus:ring-2 focus:ring-rd-500" type="text" name="userName" placeholder="Enter a user name..."><br />
      <label for="passworrd">Password</label><br/>
      <input class=" text-center text-lg text-red-500 border border-red-500 rounded-lg focus:outline-none focus:ring-2 focus:ring-rd-500" type="text" name="password" placeholder="Enter a password..."><br />
      <label for="firstName">First Name</label><br/>
      <input class="text-center text-lg text-red-500 border border-red-500 rounded-lg focus:outline-none focus:ring-2 focus:ring-rd-500" name="firstName" placeholder="Enter first name..." ><br />
      <label for="lastName">Last Name</label><br/>
      <input class="text-center text-lg text-red-500 border border-red-500 rounded-lg focus:outline-none focus:ring-2 focus:ring-rd-500" name="lastName" placeholder="Enter last name..." ><br />
      <label for="email">Email</label><br/>
      <input class="text-center text-lg text-red-500 border border-red-500 rounded-lg focus:outline-none focus:ring-2 focus:ring-rd-500" name="email" placeholder="Enter email..." >
      <label for="phone">Phone</label><br/>
      <input class="text-center text-lg text-red-500 border border-red-500 rounded-lg focus:outline-none focus:ring-2 focus:ring-rd-500" name="phone" placeholder="Enter phone..." >
      </input><br/>
      <div class="flex justify-center py-4 px-2">
      <button class="bg-red-500 text-white
                     hover:bg-red-700 hover:text-white
                    text-red-700
                    rounded-md
                    px-2
                     py-2">Add User</button>
                     </div>
    </div>
  </div>
</template>
<style scoped>
.form {
           display: flex;
           flex-direction: column;
            width: auto;
       height: auto;
       padding: 8px;
           /*
           width: 20vw;
           height: 80vh;
           */
           label {
           font-size: 16px;
           font-weight: 500;
           line-height: 18px;
           letter-spacing: 0em;
           text-align: left;
           color: #b91c1c;
           padding-top: 12px;
           }
           /*
           select {
           font-size: 12px;
           font-weight: 400;
           line-height: 16px;
           letter-spacing: 0em;
           text-align: center;
           border: 1px solid #f56565;
           border-radius: 6px;
           color: #f56565;
           padding: 8px 12px;
           margin-top: 4px;
           &::placeholder {
               color: #f56565;
           }
           }*/
.btn {
           width: fit-content;
           padding-inline: 28px;
           background-color: white;
           border-radius: 4px;
           }
       }
</style>