<script setup>
import UserLink from "~/components/UserLink.vue";

definePageMeta({
  layout: "users",
});

// const users = ref([
//     {
//         id: 1,
//         name: 'Alex'
//     },
//     {
//         id: 2,
//         name: 'Bob'
//     },
//     {
//         id: 3,
//         name: 'Marry'
//     },
// ]);

const { data } = await useFetch("https://dummyjson.com/users");
const users = ref(data.value.users);
</script>

<template>
  <div>
    <Head>
      <Title>All users</Title>
      <Meta name="description" content="All users" />
    </Head>
    <h1>All Users</h1>
    <ul class="d-flex flex-wrap list-unstyled gap-3">
      <li v-for="user in users" :key="user.id">
        <UserLink :user="user" />
      </li>
    </ul>
  </div>
</template>
<style>
h1 {
  color: red;
}
</style>
