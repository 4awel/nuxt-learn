<template>
    <div class="container">
        <h1>
            Error 404
        </h1>
        <h3>Page not found!</h3>
        <button class="btn btn-danger"><NuxtLink class="text-white" to="/">Back to Home</NuxtLink></button>
    </div>
</template>


<style scoped>
.container {
    text-align: center;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    height: 100vh;
    width: 100%;
}
</style>