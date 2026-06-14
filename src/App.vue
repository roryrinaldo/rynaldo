<template>
  <v-app>
    <Navbar />
    <v-main>
      <router-view />
    </v-main>
    <Footer />
    <Analytics />
  </v-app>
</template>

<script>
import { Analytics } from '@vercel/analytics/vue';
import Navbar from './components/TheNavigation';
import Footer from './components/TheFooter';

export default {
  name: 'App',
  components: {
    Analytics,
    Navbar,
    Footer,
  },
};
</script>

<style>
html {
  scroll-behavior: smooth;
}

body {
  background: #080a12;
  color: #f4f7fb;
}

#app {
  background: #080a12;
  font-family: 'Plus Jakarta Sans', sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}
</style>
