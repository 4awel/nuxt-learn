
<template>
  <div>
      <header class="bg-dark p-3">
        <nav class="nav container">
          <li class="nav-item">
            <nuxt-link class="nav-link text-white" to="/">Главная</nuxt-link>
          </li>
          <li class="nav-item">
            <nuxt-link class="nav-link text-white" to="/contact"
              >Контакты</nuxt-link
            >
          </li>
          <li class="nav-item">
            <nuxt-link class="nav-link text-white" to="/users/"
              >Пользователи</nuxt-link
            >
          </li>
        </nav>
      </header>
      <div class="container py-5">
          <slot></slot>
      </div>

      <footer class="bg-dark p-3">
        <p class="text-white class  container">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Maiores, aspernatur, adipisci deserunt totam repudiandae alias pariatur esse aliquid soluta vel eligendi enim quam harum dolores, eum odio ducimus amet ipsam.
        </p>
      </footer>
  </div>
</template>
<style>

header a:not(.router-link-exact-active):hover {
  text-decoration: underline;
}

header a.router-link-exact-active {
  color: #f14d34 !important;
  font-weight: 500;
}
</style>
