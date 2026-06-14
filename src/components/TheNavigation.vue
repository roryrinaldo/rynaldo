<template>
  <v-app-bar class="nav-shell" scroll-behavior="hide" scroll-threshold="120" :elevation="0" height="72" theme="dark">
    <v-container class="nav-container">
      <div class="nav-content">
        <v-app-bar-title>
          <v-btn class="brand-button" variant="text" @click="scroll('home')"> <span>R</span>ynaldo.dev</v-btn>
        </v-app-bar-title>
        <v-spacer></v-spacer>
        <v-toolbar-items class="d-none d-sm-flex">
          <v-btn v-for="item in menuItems" :key="item.target" variant="text" class="nav-link" @click="scroll(item.target)">{{ item.label }}</v-btn>
        </v-toolbar-items>

        <v-app-bar-nav-icon :aria-label="drawer ? 'Close navigation menu' : 'Open navigation menu'" @click="drawer = !drawer" class="d-flex d-sm-none">
          <v-icon>mdi-menu</v-icon>
        </v-app-bar-nav-icon>
      </div>
    </v-container>
  </v-app-bar>

  <v-navigation-drawer v-model="drawer" location="top" temporary theme="dark" class="mobile-drawer">
    <v-list class="text-center">
      <v-list-item v-for="item in mobileMenuItems" :key="item.target" @click="scroll(item.target)">
        <v-list-item-title>{{ item.label }}</v-list-item-title>
      </v-list-item>
    </v-list>
  </v-navigation-drawer>
</template>

<script>
export default {
  name: 'Navigation-Session',
  data() {
    return {
      drawer: false,
      menuItems: [
        { label: 'About', target: 'about' },
        { label: 'Skills', target: 'skill' },
        { label: 'Projects', target: 'project' },
        { label: 'Contact', target: 'contact' },
      ],
    };
  },
  computed: {
    mobileMenuItems() {
      return [{ label: 'Home', target: 'home' }, ...this.menuItems];
    },
  },
  methods: {
    scroll(refName) {
      const element = document.getElementById(refName);
      if (!element) {
        this.$router.push({ path: '/', hash: `#${refName}` });
        this.drawer = false;
        return;
      }

      const navbarOffset = 72;
      const targetPosition = element.getBoundingClientRect().top + window.scrollY - navbarOffset;

      window.scrollTo({
        top: Math.max(targetPosition, 0),
        behavior: 'smooth',
      });

      this.drawer = false;
    },
  },
};
</script>

<style scoped>
.nav-shell {
  background: rgba(8, 10, 18, 0.92) !important;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  backdrop-filter: blur(14px);
}

.nav-container {
  height: 72px;
  max-width: 1240px;
  padding-bottom: 0;
  padding-top: 0;
  width: 100%;
}

.nav-content {
  align-items: center;
  display: flex;
  min-height: 72px;
}

.brand-button {
  color: #ffffff !important;
  font-size: 1rem;
  font-weight: 900;
  letter-spacing: 0;
  text-transform: none;
}

.brand-button span {
  color: #45e6cf;
}

.nav-link {
  color: rgba(255, 255, 255, 0.78) !important;
  font-size: 0.82rem;
  font-weight: 800;
  letter-spacing: 0.04em;
  min-width: 84px;
  text-transform: none;
  transition: color 0.2s ease;
}

.nav-link:hover,
.brand-button:hover {
  color: #45e6cf !important;
}

.mobile-drawer {
  background: #080a12 !important;
}
</style>
