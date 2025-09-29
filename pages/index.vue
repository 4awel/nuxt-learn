<script setup>
const { data } = await useFetch('/api/example');
</script>
<template>
  <div>
    <h1>Home Page</h1>
    <Alert color="primary"> {{ data.mesg }}</Alert>
  </div>
</template>
<style>
h1 {
  color: red;
}
</style>
