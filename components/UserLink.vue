<template>
  <nuxt-link class="btn btn-success" :to="`/users/user-${user.id}`"
    >{{ user.firstName }} {{ user.lastName }}
    </nuxt-link>
</template>

<script setup>
const { user } = defineProps(['user']);
</script>

<style></style>
