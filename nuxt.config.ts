// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: [
    'usebootstrap'
    ],
    app: {
      head: {
        title: 'MyApp',
        meta: [
          {
            name: 'charset',
            content: 'utf-8'
          }
        ]
        // link: [
        //   {
        //     rel: 'stylesheet',
        //     href: 'css'
        //   }
        // ]
      }
    }
})