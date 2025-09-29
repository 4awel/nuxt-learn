<template>
  <div>
    <Head>
      <Title>User ID: {{ user_id }}</Title>
      <Meta name="description" :content="`User id = ${user_id}`" />
    </Head>
    <h1>ID user: {{ user_id }}</h1>
    <div class="container">
      <div
        style="display: flex; justify-content: center; align-items: center"
        class="avatar"
      >
        <img :src="data.image" alt="avatar" />
      </div>
      <hr class="hr" />
      <div class="info">
        <div class="block-name">
          <h3>{{ data.firstName }} {{ data.lastName }}</h3>
          <i>ID: {{ user_id }} | Age: {{ data.age }} </i>
        </div>
        <div class="block-description">
          <b>Email:</b>
          <p>{{ data.email }}</p>
          <hr />
          <b>Phone:</b>
          <p>{{ data.phone }}</p>
          <hr />
          <b>Adress:</b>
          <p>
            {{ data.address.address }} - {{ data.address.city }} -
            {{ data.address.state }}
          </p>
          <hr />
          <b>Company:</b>
          <p>{{ data.company.name }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
const { user_id } = useRoute().params;
definePageMeta({
  layout: "users",
});

const { data } = await useFetch(`https://dummyjson.com/users/${user_id}`);
</script>

<style scoped>
.container {
  display: flex;
  justify-content: center;
  gap: 10%;
  background-color: #9a9a9a48;
  padding: 20px;
  border-radius: 20px;
  box-shadow: 0px 0px 40px 2px #ababab;
  margin-top: 40px;
}

img {
  width: auto;
  height: 300px;
  background-color: #fff;
  border-radius: 20px;
}

.block-description {
  padding: 20px;
}

.hr {
  border: 2px solid #000;
}
</style>
