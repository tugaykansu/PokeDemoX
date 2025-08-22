<template>
  <div class="user">
    <div class="app-header">User</div>
    <p><strong>ID:</strong> {{ userStore.user?.email ?? '-' }}</p>
    <button @click="userService.logout()">
      Logout
    </button>
  </div>
</template>

<style>
.user {
  height: 100%;
  padding-bottom: 24px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
}
</style>
<script setup lang="ts">
import {useUserStore} from "@/stores/user_store.ts";
import {onMounted} from "vue";
import {userService} from "@/services/user_service.ts";

const userStore = useUserStore()

</script>
